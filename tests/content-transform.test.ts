import { describe, expect, it } from 'vitest'
import { readingMinutes } from '../build/content-transform'
import { diagramKey } from '../shared/utils/mermaid'

describe('diagramKey', () => {
  it('is stable for the same source and differs for another', () => {
    expect(diagramKey('graph LR\n A --> B')).toBe(diagramKey('graph LR\n A --> B'))
    expect(diagramKey('graph LR\n A --> B')).not.toBe(diagramKey('graph LR\n A --> C'))
    expect(diagramKey('x')).toMatch(/^mermaid-[0-9a-z]+$/)
  })
})

describe('readingMinutes', () => {
  it('ignores frontmatter and code, and never returns less than a minute', () => {
    expect(readingMinutes('---\ntitle: x\n---\nshort')).toBe(1)
    expect(readingMinutes(`---\nt: x\n---\n${'word '.repeat(600)}\n\`\`\`\n${'code '.repeat(5000)}\n\`\`\``)).toBe(3)
  })
})
