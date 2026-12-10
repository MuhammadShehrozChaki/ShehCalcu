import { describe, expect, it } from 'vitest'
import { calculateCareerGaps, gapBetweenJobs, validateTransitions } from './careerGap.js'
import { parseISODate } from './experience.js'

function d(iso) {
  return parseISODate(iso)
}

describe('career gaps', () => {
  it('measures a simple gap in years, months, and days', () => {
    const gap = gapBetweenJobs(d('2023-01-31'), d('2023-03-01'))
    expect(gap.type).toBe('gap')
    expect(gap.totalDays).toBe(28)
    expect(gap).toMatchObject({ years: 0, months: 1, days: 0 })
  })

  it('reports no gap for consecutive jobs', () => {
    const gap = gapBetweenJobs(d('2023-01-31'), d('2023-02-01'))
    expect(gap.type).toBe('none')
    expect(gap.totalDays).toBe(0)
  })

  it('reports overlap instead of a negative gap', () => {
    const gap = gapBetweenJobs(d('2023-06-01'), d('2023-05-01'))
    expect(gap.type).toBe('overlap')
    expect(gap.totalDays).toBe(0)
  })

  it('supports multiple transitions and sums real gaps only', () => {
    const result = calculateCareerGaps([
      { previousEnd: d('2020-12-31'), nextStart: d('2021-02-01') },
      { previousEnd: d('2022-06-30'), nextStart: d('2022-07-01') },
      { previousEnd: d('2023-01-15'), nextStart: d('2023-01-01') },
    ])
    expect(result.gaps[0].type).toBe('gap')
    expect(result.gaps[1].type).toBe('none')
    expect(result.gaps[2].type).toBe('overlap')
    expect(result.hasOverlaps).toBe(true)
    expect(result.totalGap.totalDays).toBe(31)
  })

  it('carries summed days over 30 into months', () => {
    const result = calculateCareerGaps([
      { previousEnd: d('2020-01-01'), nextStart: d('2020-01-31') },
      { previousEnd: d('2021-01-01'), nextStart: d('2021-01-31') },
    ])
    expect(result.totalGap.totalDays).toBe(58)
    expect(result.totalGap).toMatchObject({ years: 0, months: 1, days: 28 })
  })

  it('validates missing dates', () => {
    const errors = validateTransitions([{ previousEnd: '', nextStart: '2024-01-01' }])
    expect(errors[0].previousEnd).toBeTruthy()
  })
})
