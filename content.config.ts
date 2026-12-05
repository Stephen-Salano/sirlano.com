import { defineCollection, defineContentConfig } from '@nuxt/content'

// Placeholder collection so the content database builds. The real collections and Zod schemas
// (projects, posts, data) land in M3.
export default defineContentConfig({
  collections: {
    pages: defineCollection({
      type: 'page',
      source: 'pages/**/*.md'
    })
  }
})
