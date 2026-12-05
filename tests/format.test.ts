import { describe, expect, it } from 'vitest'
import { dateRange, formatDate, mailto, statusLabel } from '../shared/utils/format'

describe('dateRange', () => {
  it('collapses the year when both ends share it', () => {
    expect(dateRange('Jul 2022', 'Dec 2022')).toBe('Jul – Dec 2022')
  })
  it('keeps both years across a year boundary', () => {
    expect(dateRange('Nov 2025', 'Feb 2026')).toBe('Nov 2025 – Feb 2026')
  })
  it('keeps an open-ended range as is', () => {
    expect(dateRange('Sep 2026', 'Present')).toBe('Sep 2026 – Present')
  })
})

describe('statusLabel', () => {
  it('labels every status', () => {
    expect(statusLabel('in-progress')).toBe('In progress')
    expect(statusLabel('live')).toBe('Live')
  })
})

describe('mailto', () => {
  it('encodes the subject', () => {
    expect(mailto('stephen@sirlano.com', 'Backend role & a chat')).toBe('mailto:stephen@sirlano.com?subject=Backend%20role%20%26%20a%20chat')
  })
  it('omits an empty subject', () => {
    expect(mailto('stephen@sirlano.com')).toBe('mailto:stephen@sirlano.com')
  })
})

describe('formatDate', () => {
  it('formats ISO dates in UTC', () => {
    expect(formatDate('2026-12-05')).toBe('5 Dec 2026')
  })
})
