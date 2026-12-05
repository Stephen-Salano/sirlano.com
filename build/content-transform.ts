// Build-time helpers for @nuxt/content (wired in nuxt.config.ts, `content:file:afterParse`).

/** Minutes to read a markdown file at 200 words a minute (frontmatter, code fences and markup excluded), at least 1. */
export function readingMinutes(markdown: string): number {
  const text = markdown
    .replace(/^---[\s\S]*?---/, '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/[#>*_`[\]()|-]/g, ' ')
  const words = text.split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 200))
}
