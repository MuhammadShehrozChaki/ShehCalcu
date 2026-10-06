import { describe, expect, it } from 'vitest'
import {
  addDays,
  addPeriod,
  approximateFromDays,
  calculateExperience,
  daysBetween,
  diffInclusive,
  mergeIntervals,
  parseISODate,
  periodBetween,
  summarizeIntervals,
} from './experience.js'

function d(iso) {
  const date = parseISODate(iso)
  if (!date) throw new Error(`Bad date ${iso}`)
  return date
}

describe('diffInclusive', () => {
  it('counts a single working day', () => {
    expect(diffInclusive(d('2024-01-01'), d('2024-01-01'))).toEqual({
      years: 0,
      months: 0,
      days: 1,
      totalDays: 1,
    })
  })

  it('matches the calendar span from 26 Feb 2024 to 20 Feb 2026', () => {
    const result = diffInclusive(d('2024-02-26'), d('2026-02-20'))
    expect(result).toMatchObject({ years: 1, months: 11, days: 26 })
    expect(result.totalDays).toBe(daysBetween(d('2024-02-26'), d('2026-02-20')) + 1)
  })

  it('treats a non-leap calendar year as one year and 365 days', () => {
    const result = diffInclusive(d('2021-01-01'), d('2021-12-31'))
    expect(result).toMatchObject({ years: 1, months: 0, days: 0, totalDays: 365 })
  })

  it('treats a leap calendar year as one year and 366 days', () => {
    const result = diffInclusive(d('2020-01-01'), d('2020-12-31'))
    expect(result).toMatchObject({ years: 1, months: 0, days: 0, totalDays: 366 })
  })

  it('counts both leap days when a job runs from 29 Feb 2020 to 29 Feb 2024', () => {
    const result = diffInclusive(d('2020-02-29'), d('2024-02-29'))
    expect(result).toMatchObject({ years: 4, months: 0, days: 1 })
    expect(result.totalDays).toBe(daysBetween(d('2020-02-29'), d('2024-02-29')) + 1)
  })

  it('handles a job that starts on a leap day and ends the following February', () => {
    const result = diffInclusive(d('2020-02-29'), d('2021-02-28'))
    expect(result.years).toBe(1)
    expect(result.months).toBe(0)
    expect(result.days).toBe(1)
    expect(result.totalDays).toBe(366)
  })

  it('crosses a year boundary', () => {
    expect(diffInclusive(d('2019-12-31'), d('2020-01-01'))).toMatchObject({
      years: 0,
      months: 0,
      days: 2,
      totalDays: 2,
    })
  })

  it('handles a month-end start in a non-leap February', () => {
    const result = diffInclusive(d('2021-01-31'), d('2021-02-28'))
    expect(result.totalDays).toBe(29)
    expect(periodBetween(d('2021-01-31'), addDays(d('2021-02-28'), 1))).toEqual({
      years: result.years,
      months: result.months,
      days: result.days,
    })
  })

  it('returns null when the end date is earlier than the start date', () => {
    expect(diffInclusive(d('2024-05-02'), d('2024-05-01'))).toBeNull()
  })

  it('round-trips a calendar period so stacked jobs stay consistent', () => {
    const period = diffInclusive(d('2024-02-26'), d('2026-02-20'))
    const origin = d('2000-01-01')
    const cursor = addPeriod(origin, period)
    expect(periodBetween(origin, cursor)).toEqual({
      years: period.years,
      months: period.months,
      days: period.days,
    })
  })
})

describe('mergeIntervals', () => {
  it('merges a partial overlap into one span', () => {
    const merged = mergeIntervals([
      { start: d('2020-01-01'), end: d('2022-12-31') },
      { start: d('2021-06-01'), end: d('2026-10-06') },
    ])
    expect(merged).toHaveLength(1)
    expect(merged[0].start).toEqual(d('2020-01-01'))
    expect(merged[0].end).toEqual(d('2026-10-06'))
  })

  it('drops a job that sits entirely inside another job', () => {
    const merged = mergeIntervals([
      { start: d('2020-01-01'), end: d('2022-12-31') },
      { start: d('2021-06-01'), end: d('2021-12-01') },
    ])
    expect(merged).toEqual([{ start: d('2020-01-01'), end: d('2022-12-31') }])
  })

  it('merges jobs that touch on consecutive days', () => {
    const merged = mergeIntervals([
      { start: d('2020-01-01'), end: d('2020-01-31') },
      { start: d('2020-02-01'), end: d('2020-02-10') },
    ])
    expect(merged).toEqual([{ start: d('2020-01-01'), end: d('2020-02-10') }])
  })

  it('keeps a one-day gap separate', () => {
    const merged = mergeIntervals([
      { start: d('2020-01-01'), end: d('2020-01-31') },
      { start: d('2020-02-02'), end: d('2020-02-10') },
    ])
    expect(merged).toHaveLength(2)
  })

  it('merges three overlapping ranges regardless of input order', () => {
    const merged = mergeIntervals([
      { start: d('2021-05-01'), end: d('2021-08-01') },
      { start: d('2021-01-01'), end: d('2021-06-01') },
      { start: d('2021-07-15'), end: d('2021-12-31') },
    ])
    expect(merged).toEqual([{ start: d('2021-01-01'), end: d('2021-12-31') }])
  })
})

describe('summarizeIntervals', () => {
  it('does not double-count the overlapping example', () => {
    const jobs = [
      { start: d('2020-01-01'), end: d('2022-12-31') },
      { start: d('2021-06-01'), end: d('2026-10-06') },
    ]
    const total = summarizeIntervals(jobs)
    const span = diffInclusive(d('2020-01-01'), d('2026-10-06'))
    expect(total.totalDays).toBe(span.totalDays)
    expect(total.years).toBe(span.years)
    expect(total.months).toBe(span.months)
    expect(total.days).toBe(span.days)

    const gross = jobs.reduce((sum, job) => sum + diffInclusive(job.start, job.end).totalDays, 0)
    expect(total.totalDays).toBeLessThan(gross)
  })

  it('adds separate periods with a gap instead of filling the gap', () => {
    const total = summarizeIntervals([
      { start: d('2020-01-01'), end: d('2020-06-30') },
      { start: d('2020-08-01'), end: d('2020-12-31') },
    ])
    const first = diffInclusive(d('2020-01-01'), d('2020-06-30'))
    const second = diffInclusive(d('2020-08-01'), d('2020-12-31'))
    expect(total.totalDays).toBe(first.totalDays + second.totalDays)
    expect(total).toMatchObject({ years: 0, months: 11, days: 0 })
    const gapFilled = diffInclusive(d('2020-01-01'), d('2020-12-31'))
    expect(total.totalDays).toBeLessThan(gapFilled.totalDays)
  })
})

describe('calculateExperience', () => {
  it('keeps each company full length and adjusts only the total', () => {
    const result = calculateExperience([
      { company: 'A', start: d('2020-01-01'), end: d('2022-12-31'), present: false },
      { company: 'B', start: d('2021-06-01'), end: d('2022-06-01'), present: true },
    ])

    expect(result.breakdown[0].duration).toMatchObject({ years: 3, months: 0, days: 0 })
    expect(result.breakdown[1].duration.totalDays).toBe(
      daysBetween(d('2021-06-01'), d('2022-06-01')) + 1,
    )
    expect(result.total.totalDays).toBe(diffInclusive(d('2020-01-01'), d('2022-12-31')).totalDays)
    expect(result.overlapAdjusted).toBe(true)
    expect(result.total.decimalYears).toBeCloseTo(result.total.totalDays / 365.2425, 10)
  })

  it('reports no overlap adjustment when jobs do not overlap', () => {
    const result = calculateExperience([
      { company: 'A', start: d('2018-01-01'), end: d('2018-12-31'), present: false },
      { company: 'B', start: d('2019-03-01'), end: d('2019-06-15'), present: false },
    ])
    expect(result.overlapAdjusted).toBe(false)
  })
})

describe('approximateFromDays', () => {
  it('uses the exact day count', () => {
    const approx = approximateFromDays(726)
    expect(approx.totalDays).toBe(726)
    expect(approx.decimalYears).toBeCloseTo(726 / 365.2425, 10)
  })
})
