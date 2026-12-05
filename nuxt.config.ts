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

  // Deployed servers override these at runtime with NUXT_SITE_URL and NUXT_SITE_ENV. The site is indexable only when
  // env is `production`, so staging (NUXT_SITE_ENV=staging) is kept out of search engines.
  site: {
    url: 'https://sirlano.com',
    name: 'Stephen Salano',
    description: 'Backend engineer in Nairobi, building Java and Spring backends.',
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
    description: 'Backend engineer in Nairobi, building Java and Spring backends.'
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
