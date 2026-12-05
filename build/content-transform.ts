import { renderMermaidSVG } from 'beautiful-mermaid'

// Build-time transforms for @nuxt/content (wired in nuxt.config.ts, `content:file:afterParse`). They run in Node when
// a file is parsed, so the browser never loads a diagram library.

/** A minimark node: [tag, props, ...children], or a text string. */
export type MinimarkNode = string | [string, Record<string, unknown>, ...MinimarkNode[]]

// Colours are CSS variables, so a diagram follows the light/dark theme with the rest of the page.
const theme = {
  bg: 'var(--ui-bg)',
  fg: 'var(--ui-text-highlighted)',
  line: 'var(--ui-border-accented)',
  accent: 'var(--splash)',
  muted: 'var(--ui-text-muted)',
  surface: 'var(--ui-bg-elevated)',
  border: 'var(--ui-border-accented)',
  font: 'Geist',
  transparent: true
}

/** Replaces every ```mermaid block with a `mermaid-diagram` node carrying the rendered SVG (and the source, for alt). */
export function renderMermaidBlocks(nodes: MinimarkNode[], render: (code: string) => string = code => renderMermaidSVG(code, theme)): MinimarkNode[] {
  return nodes.map((node) => {
    if (typeof node === 'string') return node
    const [tag, props, ...children] = node
    if (tag === 'pre' && props.language === 'mermaid' && typeof props.code === 'string') {
      return ['mermaid-diagram', { svg: render(props.code), source: props.code.trim() }]
    }
    return [tag, props, ...renderMermaidBlocks(children, render)]
  })
}

/** Minutes to read a markdown file at 200 words a minute (frontmatter, code fences and markup excluded), at least 1. */
export function readingMinutes(markdown: string): number {
  const text = markdown
    .replace(/^---[\s\S]*?---/, '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/[#>*_`[\]()|-]/g, ' ')
  const words = text.split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 200))
}
