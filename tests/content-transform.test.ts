import { describe, expect, it } from 'vitest'
import { readingMinutes, renderMermaidBlocks, type MinimarkNode } from '../build/content-transform'

describe('renderMermaidBlocks', () => {
  it('replaces mermaid blocks, nested ones included, and leaves other code alone', () => {
    const nodes: MinimarkNode[] = [
      ['pre', { language: 'mermaid', code: 'graph LR\n A --> B\n' }],
      ['pre', { language: 'java', code: 'class A {}' }],
      ['div', {}, ['pre', { language: 'mermaid', code: 'graph TD\n X --> Y' }]]
    ]
    const out = renderMermaidBlocks(nodes, code => `svg:${code}`)
    expect(out[0]).toEqual(['mermaid-diagram', { svg: 'svg:graph LR\n A --> B\n', source: 'graph LR\n A --> B' }])
    expect(out[1]).toEqual(nodes[1])
    expect(out[2]).toEqual(['div', {}, ['mermaid-diagram', { svg: 'svg:graph TD\n X --> Y', source: 'graph TD\n X --> Y' }]])
  })

  it('renders real SVG with the theme variables', () => {
    const [node] = renderMermaidBlocks([['pre', { language: 'mermaid', code: 'graph LR\n  A --> B' }]])
    expect(Array.isArray(node) && String(node[1].svg)).toContain('<svg')
  })
})

describe('readingMinutes', () => {
  it('ignores frontmatter and code, and never returns less than a minute', () => {
    expect(readingMinutes('---\ntitle: x\n---\nshort')).toBe(1)
    expect(readingMinutes(`---\nt: x\n---\n${'word '.repeat(600)}\n\`\`\`\n${'code '.repeat(5000)}\n\`\`\``)).toBe(3)
  })
})
