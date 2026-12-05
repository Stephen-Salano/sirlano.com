/** A minimark node, as @nuxt/content stores a parsed body: [tag, props, ...children], or text. */
type MinimarkNode = string | [string, Record<string, unknown>, ...MinimarkNode[]]

function countWords(node: unknown): number {
  if (typeof node === 'string') return node.split(/\s+/).filter(Boolean).length
  if (!Array.isArray(node)) return 0
  const [tag, , ...children] = node as [string, unknown, ...unknown[]]
  // Code and diagrams are skimmed, not read word by word.
  if (tag === 'pre' || tag === 'style') return 0
  return children.reduce<number>((sum, child) => sum + countWords(child), 0)
}

/**
 * Minutes to read a parsed page body at 200 words a minute, at least 1. Worked out when the page renders rather than
 * stored in frontmatter: a stored number would go stale and Studio would write it into the file.
 */
export function readingMinutes(body: unknown): number {
  const nodes: MinimarkNode[] = body && typeof body === 'object' && 'value' in body && Array.isArray(body.value) ? body.value : []
  const words = nodes.reduce<number>((sum, node) => sum + countWords(node), 0)
  return Math.max(1, Math.round(words / 200))
}
