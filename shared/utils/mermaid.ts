// Mermaid diagrams are drawn by beautiful-mermaid with these colours. They're CSS variables, so a diagram follows the
// light/dark theme with the rest of the page.
export const mermaidTheme = {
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

/** A short, stable key for a diagram's source (FNV-1a), so its SVG can be cached in the page payload. */
export function diagramKey(source: string): string {
  let hash = 0x811c9dc5
  for (let i = 0; i < source.length; i++) {
    hash ^= source.charCodeAt(i)
    hash = Math.imul(hash, 0x01000193)
  }
  return `mermaid-${(hash >>> 0).toString(36)}`
}
