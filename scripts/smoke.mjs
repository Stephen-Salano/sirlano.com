// Smoke test of the production build: starts .output/server on a spare port and checks what a visitor gets, against
// what the content database says should exist. Catches the regressions lint, typecheck and unit tests can't see
// (a nav link vanishing, a draft leaking, a page 500ing, an asset 404ing).
//
//   pnpm build && pnpm smoke
//
// SMOKE_URL checks a server that is already running instead (CI runs the Docker image this way, as Coolify does).
// SMOKE_SITE_URL and SMOKE_SITE_ENV, when set, are the site settings the server was built with: the checks then also
// cover robots and canonical links, which prerendered pages keep from build time.
import { spawn } from 'node:child_process'
import { DatabaseSync } from 'node:sqlite'

const port = 3917
const base = process.env.SMOKE_URL || `http://localhost:${port}`
const siteUrl = process.env.SMOKE_SITE_URL
const siteEnv = process.env.SMOKE_SITE_ENV
const db = new DatabaseSync('.data/content/contents.sqlite', { readOnly: true })
const posts = db.prepare('SELECT path, draft FROM _content_posts').all()
const projects = db.prepare('SELECT path, draft, caseStudy FROM _content_projects').all()
const publishedPosts = posts.filter(post => !post.draft)

const server = process.env.SMOKE_URL ? null : spawn(process.execPath, ['.output/server/index.mjs'], { env: { ...process.env, PORT: String(port), NUXT_SITE_URL: '', NUXT_STUDIO_AUTH_GOOGLE_CLIENT_ID: '' }, stdio: 'ignore' })
const failures = []
const check = (ok, message) => { if (!ok) failures.push(message) }
const status = async path => (await fetch(base + path, { redirect: 'manual' })).status
const html = async path => (await fetch(base + path)).text()

try {
  for (let i = 0; i < 120; i++) {
    try { if ((await fetch(base + '/')).ok) break } catch { /* not up yet */ }
    await new Promise(resolve => setTimeout(resolve, 250))
  }

  for (const path of ['/', '/writing', '/resume', '/rss.xml', '/sitemap.xml', '/llms.txt', '/healthz']) {
    check(await status(path) === 200, `${path} should be 200`)
  }
  // Rendered on request, not prerendered: a 500 here means the server can't query content (in Docker, the database
  // folder's permissions).
  const missing = await status('/work/smoke-test-missing-page')
  check(missing === 404, `an unknown page should be 404, got ${missing}`)

  // Published posts are reachable and listed; drafts stay hidden from visitors.
  const writing = await html('/writing')
  for (const post of posts) {
    const code = await status(post.path)
    if (post.draft) check(code === 404, `draft ${post.path} should be 404 for visitors, got ${code}`)
    else {
      check(code === 200, `${post.path} should be 200, got ${code}`)
      check(writing.includes(`href="${post.path}"`), `/writing should list ${post.path}`)
    }
  }

  // The header's Writing link exists exactly when there's something to read.
  const home = await html('/')
  const hasWritingLink = home.includes('href="/writing"')
  check(hasWritingLink === publishedPosts.length > 0, `header Writing link: ${hasWritingLink ? 'shown' : 'hidden'} with ${publishedPosts.length} published post(s)`)

  for (const project of projects.filter(project => project.caseStudy)) {
    const code = await status(project.path)
    check(code === (project.draft ? 404 : 200), `case study ${project.path} (draft: ${Boolean(project.draft)}) returned ${code}`)
  }

  if (siteUrl && siteEnv) {
    const robots = home.match(/<meta name="robots" content="([^"]*)"/)?.[1] ?? ''
    const indexable = siteEnv === 'production'
    check(robots.startsWith(indexable ? 'index' : 'noindex'), `home robots meta should be ${indexable ? 'index' : 'noindex'} for ${siteEnv}, got "${robots}"`)
    const canonical = home.match(/<link rel="canonical" href="([^"]*)"/)?.[1] ?? ''
    check(canonical.startsWith(siteUrl), `home canonical should start with ${siteUrl}, got "${canonical}"`)
  }

  // Every script and stylesheet the home page references must load.
  const assets = [...new Set([...home.matchAll(/(?:href|src)="(\/_nuxt\/[^"]+)"/g)].map(match => match[1]))]
  check(assets.length > 0, 'home page references no /_nuxt assets')
  for (const asset of assets) check(await status(asset) === 200, `${asset} should be 200`)
}
finally {
  server?.kill()
}

if (failures.length) {
  console.error(`smoke: ${failures.length} problem(s):\n  ${failures.join('\n  ')}`)
  process.exitCode = 1
}
else console.log(`smoke: ok (${posts.length} posts, ${publishedPosts.length} published, ${projects.filter(p => p.caseStudy).length} case studies)`)
