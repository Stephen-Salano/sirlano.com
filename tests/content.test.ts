import { describe, expect, it } from 'vitest'
import { diagramKey } from '../shared/utils/mermaid'
import { readingMinutes } from '../shared/utils/reading'

describe('diagramKey', () => {
  it('is stable for the same source and differs for another', () => {
    expect(diagramKey('graph LR\n A --> B')).toBe(diagramKey('graph LR\n A --> B'))
    expect(diagramKey('graph LR\n A --> B')).not.toBe(diagramKey('graph LR\n A --> C'))
    expect(diagramKey('x')).toMatch(/^mermaid-[0-9a-z]+$/)
  })
})

describe('readingMinutes', () => {
  it('counts prose at 200 words a minute, skips code, and is at least 1', () => {
    expect(readingMinutes({ value: [['p', {}, 'short']] })).toBe(1)
    const prose = ['p', {}, 'word '.repeat(600)]
    const code = ['pre', { language: 'java' }, ['code', {}, 'code '.repeat(5000)]]
    expect(readingMinutes({ value: [prose, ['div', {}, code]] })).toBe(3)
    expect(readingMinutes(undefined)).toBe(1)
  })
})
