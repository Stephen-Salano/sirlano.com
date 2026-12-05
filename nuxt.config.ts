// https://nuxt.com/docs/api/configuration/nuxt-config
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
    // Images change only with a new deploy; a week in browsers and on Cloudflare.
    '/images/**': { headers: { 'cache-control': 'public, max-age=604800, stale-while-revalidate=86400' } }
  },

  nitro: {
    // Ship .gz and .br next to every static file, so the server never compresses on the fly.
    compressPublicAssets: true
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/logo-mark.svg' }]
    }
  },

  security: {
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
    experimental: { sqliteConnector: 'native' }
  },

  // Auth (Google, my email only) and the GitHub token arrive at runtime as NUXT_STUDIO_* variables in M3.
  studio: {
    repository: {
      provider: 'github',
      owner: 'Stephen-Salano',
      repo: 'sirlano.com',
      branch: 'main'
    }
  },

  // nuxt-llms owns /llms.txt and /llms-full.txt (fed by @nuxt/content), so the copy bundled in @nuxtjs/seo is off.
  llms: {
    domain: 'https://sirlano.com',
    title: 'Stephen Salano',
    description: 'Full-stack engineer in Nairobi with a backend focus: Java, Spring Boot, Nuxt and PostgreSQL.'
  },
  aiReady: {
    llmsTxt: false,
    llmsFullTxt: false
  },
  // No OG image template or renderer until M5. Skew protection polls for new builds, which a small static-first site
  // does not need.
  ogImage: { enabled: false },
  skewProtection: false,

  compatibilityDate: '2026-12-01'
})
