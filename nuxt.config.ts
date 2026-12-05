// https://nuxt.com/docs/api/configuration/nuxt-config
import process from 'node:process'
// M1 registers every module with the smallest config that boots. Each module is configured properly in its own
// milestone: tokens and fonts (M2), collections and Studio auth (M3), CSP for Cal.com and Turnstile (M4), OG images,
// JSON-LD and llms.txt content (M5).
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    // Also registers @nuxt/fonts, @nuxt/icon and @nuxtjs/color-mode, so those are not listed here.
    '@nuxt/ui',
    '@nuxt/content',
    'nuxt-studio',
    '@nuxt/image',
    '@nuxtjs/seo',
    'nuxt-llms',
    'nuxt-security'
  ],

  devtools: { enabled: true },

  css: ['~/assets/css/main.css'],

  ui: {
    // Generate theme CSS only for the components we use (Toast is created through useToast, so it's listed).
    experimental: { componentDetection: ['Toast'] }
  },

  // Light (cream) by default; the dark variant follows the visitor's system setting.
  colorMode: {
    preference: 'system',
    fallback: 'light'
  },

  // Self-hosted at build (/_fonts). Only Geist 400 and Habibi are preloaded: they render the first screen.
  fonts: {
    defaults: {
      subsets: ['latin'],
      styles: ['normal'],
      preload: false
    },
    families: [
      { name: 'Geist', weights: [400, 500, 600], preload: { weights: [400] } },
      { name: 'Habibi', weights: [400], preload: true },
      { name: 'Geist Mono', weights: [400, 500] }
    ]
  },

  // Icons come from the installed @iconify-json sets and render on the server, so no request ever goes to the
  // Iconify API (CSP, offline, speed). Names live in content YAML, which the client-bundle scanner can't see.
  icon: {
    serverBundle: 'local',
    // Missing icons fail loudly in dev instead of being fetched from api.iconify.design (a third party, and blocked by
    // the CSP in production anyway).
    fallbackToApi: false
  },

  image: {
    format: ['avif', 'webp'],
    // Optimised images change only with a deploy: a week instead of IPX's 60s default.
    ipx: { maxAge: 604800 }
  },

  routeRules: {
    // Content pages are static between deploys: render them at build time. Studio (M3) still has a server.
    '/': { prerender: true },
    '/work/**': { prerender: true },
    '/writing': { prerender: true },
    '/writing/**': { prerender: true },
    '/resume': { prerender: true },
    '/rss.xml': { prerender: true },
    // Images change only with a new deploy; a week in browsers and on Cloudflare.
    '/images/**': { headers: { 'cache-control': 'public, max-age=604800, stale-while-revalidate=86400' } }
  },

  nitro: {
    // Ship .gz and .br next to every static file, so the server never compresses on the fly.
    compressPublicAssets: true,
    // Case studies and posts are found by following links from the home page and /writing.
    prerender: { crawlLinks: true, routes: ['/', '/writing', '/resume', '/rss.xml'] }
  },

  app: {
    // One asset folder per build. Rolldown can change a chunk's contents without changing its name (the CSS list it
    // preloads isn't in its hash), and /_nuxt is cached for a year, so a returning visitor would get a stale chunk after
    // a deploy and the page would fail to load. A folder per commit (Coolify's SOURCE_COMMIT, else the build time)
    // makes every deploy's URLs new, while files stay immutable within a build.
    buildAssetsDir: `/_nuxt/${process.env.SOURCE_COMMIT?.slice(0, 8) || Date.now().toString(36)}/`,
    head: {
      htmlAttrs: { lang: 'en' },
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/logo-mark.svg' }]
    }
  },

  security: {
    // Its console/debugger stripping sets esbuild options, which Vite 8 (oxc) ignores with a warning: it never removed
    // anything here. Off until nuxt-security supports oxc.
    removeLoggers: false,
    headers: {
      contentSecurityPolicy: {
        // nuxt-security's default plus 'wasm-unsafe-eval': @nuxt/content queries a WebAssembly SQLite in the browser on
        // client-side navigation, and compiling WebAssembly needs it. It allows WASM only, not eval().
        'script-src': ["'self'", 'https:', "'unsafe-inline'", "'strict-dynamic'", "'nonce-{{nonce}}'", "'wasm-unsafe-eval'"]
      }
    }
  },

  // Deployed servers override these at runtime with NUXT_SITE_URL and NUXT_SITE_ENV. The site is indexable only when
  // env is `production`, so staging (NUXT_SITE_ENV=staging) is kept out of search engines.
  site: {
    url: 'https://sirlano.com',
    name: 'Stephen Salano',
    description: 'Full-stack engineer in Nairobi with a backend focus: Java, Spring Boot, Nuxt and PostgreSQL.',
    defaultLocale: 'en'
  },

  content: {
    // Node's built-in SQLite (node:sqlite), so the Docker image needs no native addon such as better-sqlite3.
    experimental: { sqliteConnector: 'native' },
    build: {
      markdown: {
        // Shiki at build time. Colour mode sets .light/.dark on <html>, which these dual themes follow.
        highlight: {
          theme: { default: 'github-light', dark: 'github-dark' },
          langs: ['java', 'kotlin', 'ts', 'js', 'vue', 'bash', 'yaml', 'json', 'sql', 'xml', 'http', 'diff']
        },
        toc: { depth: 3 }
      }
    }
  },

  // Studio commits to staging until M7 (main becomes production then). Secrets arrive at runtime:
  // NUXT_STUDIO_AUTH_GOOGLE_CLIENT_ID/_SECRET/_MODERATORS (my email only), NUXT_STUDIO_AUTH_SESSION_SECRET and
  // NUXT_STUDIO_GIT_GITHUB_TOKEN (fine-grained, this repo, contents read/write). Uploads are committed under public/.
  studio: {
    repository: {
      provider: 'github',
      owner: 'Stephen-Salano',
      repo: 'sirlano.com',
      branch: 'staging'
    },
    git: { commit: { messagePrefix: 'content: ' } }
  },

  // nuxt-llms owns /llms.txt and /llms-full.txt (fed by @nuxt/content), so the copy bundled in @nuxtjs/seo is off.
  llms: {
    domain: 'https://sirlano.com',
    title: 'Stephen Salano',
    description: 'Full-stack engineer in Nairobi with a backend focus: Java, Spring Boot, Nuxt and PostgreSQL.',
    // @nuxt/content 3.17's /raw/<path>.md route answers 404 for every page (its `slug.md` route param never arrives),
    // and the llms.txt links to it break prerendering. Off until fixed; raw markdown per article is an M5 item.
    contentRawMarkdown: false,
    // Content pages (case studies, writing) join automatically from M3; M5 fills in the rest.
    sections: [
      {
        title: 'Stephen Salano',
        description: 'Profile, work and contact. Open to remote roles in EMEA.',
        links: [
          { title: 'Home', description: 'About, selected work, experience, skills and contact', href: 'https://sirlano.com/' },
          { title: 'Résumé (PDF)', href: 'https://sirlano.com/resume.pdf' },
          { title: 'TIZI', description: 'Live operations platform for sports academies (co-founder and CTO)', href: 'https://tizi.software' },
          { title: 'DepSight4J+', description: 'Open-source Java dependency analysis API', href: 'https://github.com/Stephen-Salano/depsight-api' },
          { title: 'GitHub', href: 'https://github.com/Stephen-Salano' },
          { title: 'LinkedIn', href: 'https://www.linkedin.com/in/stephen-salano' },
          { title: 'Book a call', description: '30-minute intro call', href: 'https://cal.com/stephen-salano/30min' }
        ]
      }
    ]
  },
  aiReady: {
    llmsTxt: false,
    llmsFullTxt: false
  },
  // The sitemap only changes when the site is rebuilt (every Studio publish redeploys), so it's generated at build and
  // its runtime code is left out of the server.
  sitemap: { zeroRuntime: true },
  // No OG image template or renderer until M5. Skew protection polls for new builds, which a small static-first site
  // does not need.
  ogImage: { enabled: false },
  skewProtection: false,

  compatibilityDate: '2026-12-01'
})
