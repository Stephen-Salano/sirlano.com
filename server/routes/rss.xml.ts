// Explicit: the app's typecheck would otherwise resolve the browser-side queryCollection, which takes no event.
import { queryCollection } from '@nuxt/content/nitro'

// RSS 2.0 for published posts, prerendered at build (routeRules). Drafts never appear.
const escapeXml = (value: string) => value
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;')

export default defineEventHandler(async (event) => {
  const site = getSiteConfig(event)
  const siteName = site.name ?? 'Stephen Salano'
  const posts = await queryCollection(event, 'posts')
    .where('draft', '=', false)
    .select('path', 'title', 'description', 'date', 'tags')
    .order('date', 'DESC')
    .all()

  const items = posts.map(post => `
    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${site.url}${post.path}</link>
      <guid isPermaLink="true">${site.url}${post.path}</guid>
      <description>${escapeXml(post.description)}</description>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>${post.tags.map(tag => `
      <category>${escapeXml(tag)}</category>`).join('')}
    </item>`).join('')

  setHeader(event, 'content-type', 'application/rss+xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(siteName)}: Writing</title>
    <link>${site.url}/writing</link>
    <atom:link href="${site.url}/rss.xml" rel="self" type="application/rss+xml"/>
    <description>Notes from the build, by ${escapeXml(siteName)}.</description>
    <language>en</language>${items}
  </channel>
</rss>
`
})
