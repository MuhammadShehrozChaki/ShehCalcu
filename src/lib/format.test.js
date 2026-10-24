import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { diffInclusive, parseISODate } from './experience.js'
import { buildResultText, formatDecimalYears, formatDuration, formatLongDate } from './format.js'
import { site } from '../content/site.js'

describe('formatters', () => {
  it('formats a mixed duration with correct plurals', () => {
    expect(formatDuration({ years: 1, months: 11, days: 26 })).toBe('1 Year 11 Months 26 Days')
    expect(formatDuration({ years: 0, months: 1, days: 0 })).toBe('0 Years 1 Month 0 Days')
  })

  it('formats dates as 26 Feb 2024', () => {
    expect(formatLongDate(parseISODate('2024-02-26'))).toBe('26 Feb 2024')
    expect(formatLongDate(parseISODate('2026-03-01'))).toBe('01 Mar 2026')
  })

  it('keeps very small decimal years readable', () => {
    expect(formatDecimalYears(0.0001)).toBe('< 0.01')
    expect(formatDecimalYears(1.987)).toBe('1.99')
  })

  it('builds a copy summary without dropping the overlap note', () => {
    const start = parseISODate('2020-01-01')
    const end = parseISODate('2020-12-31')
    const text = buildResultText({
      total: { years: 1, months: 0, days: 0, decimalYears: 1, approximateMonths: 12, totalDays: 366 },
      overlapAdjusted: true,
      breakdown: [
        {
          company: 'ABC Ltd.',
          start,
          end,
          present: false,
          duration: diffInclusive(start, end),
        },
      ],
    })
    expect(text).toContain('ABC Ltd.')
    expect(text).toContain('01 Jan 2020')
    expect(text).not.toContain('Approximate:')
    expect(text).toContain('Overlapping dates were counted once')
    expect(text).toContain('not stored')
  })
})

describe('public SEO files', () => {
  it('points robots and the sitemap at the configured site URL', () => {
    const robots = readFileSync(new URL('../../public/robots.txt', import.meta.url), 'utf8')
    const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
    expect(robots).toContain(`${site.url}/sitemap.xml`)
    expect(sitemap).toContain(`${site.url}/`)
    expect(site.title).toMatch(/Work Experience|Career Calculators/i)
    expect(site.description.length).toBeGreaterThan(40)
  })
})
