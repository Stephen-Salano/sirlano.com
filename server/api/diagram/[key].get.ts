import { queryCollection } from '@nuxt/content/server'

// The SVG for one ```mermaid block in our own content, found by its key (diagramKey of the source). Pages that weren't
// prerendered with the diagram in their payload (drafts opened by link, every page in `pnpm dev`) fetch it from here
// when the browser renders them, so the 1.5 MB renderer stays on the server. Only diagrams that exist in content/ are
// drawn: visitors can't make the server render arbitrary input.
type Node = string | [string, Record<string, unknown>, ...Node[]]

function mermaidSources(node: unknown, found: string[]): void {
  if (!Array.isArray(node)) return
  const [tag, props, ...children] = node as [string, Record<string, unknown> | undefined, ...unknown[]]
  const code = props?.code
  if (tag === 'pre' && typeof code === 'string' && (props?.language === 'mermaid' || String(props?.className ?? '').includes('language-mermaid'))) {
    found.push(code.trim())
  }
  for (const child of children) mermaidSources(child, found)
}

function bodyNodes(body: unknown): Node[] {
  return body && typeof body === 'object' && 'value' in body && Array.isArray(body.value) ? body.value : []
}

const drawn = new Map<string, string>()

export default defineEventHandler(async (event) => {
  const key = getRouterParam(event, 'key') ?? ''
  const cached = drawn.get(key)
  if (cached) return cached

  const [projects, posts] = await Promise.all([
    queryCollection(event, 'projects').select('body').all(),
    queryCollection(event, 'posts').select('body').all()
  ])
  const sources: string[] = []
  for (const page of [...projects, ...posts]) bodyNodes(page.body).forEach(node => mermaidSources(node, sources))
  const source = sources.find(candidate => diagramKey(candidate) === key)
  if (!source) throw createError({ statusCode: 404, statusMessage: 'Diagram not found' })

  const { renderMermaidSVG } = await import('beautiful-mermaid')
  const svg = renderMermaidSVG(source, mermaidTheme)
  drawn.set(key, svg)
  setHeader(event, 'cache-control', 'public, max-age=3600')
  return svg
})
