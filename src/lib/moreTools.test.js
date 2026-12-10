import { describe, expect, it } from 'vitest'
import { dateDifference, shiftDate, validateDifferenceInputs, validateShiftInputs } from './dateCalc.js'
import { parseISODate } from './experience.js'
import { calculateGpa, validateGpaInputs } from './gpa.js'
import { marksPercentage, percentChange, percentOf, validatePercentageInputs } from './percentage.js'
import { formatClock, parseTime, shiftTime, timeBetween, validateBetweenInputs } from './timeCalc.js'

const d = parseISODate

describe('date calculator', () => {
  it('measures the gap without the end date by default', () => {
    const result = dateDifference(d('2026-01-01'), d('2026-03-15'))
    expect(result).toMatchObject({ years: 0, months: 2, days: 14, totalDays: 73, weeks: 10, weekDays: 3 })
  })

  it('counts the end date when asked and swaps reversed dates', () => {
    const result = dateDifference(d('2026-01-02'), d('2026-01-01'), true)
    expect(result).toMatchObject({ swapped: true, totalDays: 2 })
  })

  it('adds months clamped to the month end and reports the weekday', () => {
    const { result, weekday } = shiftDate(d('2026-01-31'), { months: 1 })
    expect(result).toEqual(d('2026-02-28'))
    expect(weekday).toBe('Saturday')
  })

  it('subtracts weeks and days', () => {
    expect(shiftDate(d('2026-12-11'), { weeks: 2, days: 1 }, -1).result).toEqual(d('2026-11-26'))
  })

  it('validates inputs', () => {
    expect(validateDifferenceInputs({ startIso: '', endIso: '2026-13-01' }).errors).toEqual({
      start: 'Please enter a start date.',
      end: 'Please enter a valid end date.',
    })
    expect(validateShiftInputs({ dateIso: '2026-01-01', sign: 1 }).errors.years).toBeTruthy()
    expect(validateShiftInputs({ dateIso: '2026-01-01', yearsValue: '1000', sign: 1, }).errors.years).toBeUndefined()
    expect(validateShiftInputs({ dateIso: '9000-01-01', yearsValue: '1000', sign: 1 }).errors.years).toMatch(/9999/)
    expect(validateDifferenceInputs({ startIso: '0001-01-01', endIso: '2026-01-01' }).errors.start).toMatch(/1900/)
    expect(validateShiftInputs({ dateIso: '1950-01-01', yearsValue: '100', sign: -1 }).errors.years).toMatch(/1900/)
  })
})

describe('time calculator', () => {
  it('measures a day shift with a break', () => {
    const result = timeBetween(parseTime('09:15'), parseTime('18:40'), 30)
    expect(result).toMatchObject({ overnight: false, totalMinutes: 535, decimalHours: 8.92 })
  })

  it('reads an earlier end time as the next day', () => {
    expect(timeBetween(parseTime('22:00'), parseTime('06:00'))).toMatchObject({ overnight: true, totalMinutes: 480 })
  })

  it('adds and subtracts across midnight', () => {
    expect(shiftTime(parseTime('22:30'), { hours: 3 })).toEqual({ resultMinutes: 90, dayOffset: 1 })
    expect(shiftTime(parseTime('01:00'), { hours: 2 }, -1)).toEqual({ resultMinutes: 23 * 60, dayOffset: -1 })
    expect(formatClock(90)).toBe('1:30 AM')
    expect(formatClock(12 * 60)).toBe('12:00 PM')
  })

  it('rejects a break longer than the shift', () => {
    expect(validateBetweenInputs({ startValue: '09:00', endValue: '10:00', breakValue: '90' }).errors.break).toBeTruthy()
  })
})

describe('GPA calculator', () => {
  it('weights grade points by credit hours', () => {
    const result = calculateGpa([
      { credits: 3, points: 4 },
      { credits: 3, points: 3 },
      { credits: 2, points: 2.67 },
    ])
    expect(result).toMatchObject({ gpa: 3.29, credits: 8, qualityPoints: 26.34 })
  })

  it('combines with a previous CGPA', () => {
    const result = calculateGpa([{ credits: 15, points: 3.5 }], { cgpa: 3, credits: 45 })
    expect(result).toMatchObject({ cgpa: 3.13, totalCredits: 60 })
  })

  it('validates grades, custom points and half-filled previous CGPA', () => {
    const validated = validateGpaInputs({
      courses: [
        { credits: '3', grade: 'custom', customPoints: '4.5' },
        { credits: '', grade: '' },
      ],
      previousCgpaValue: '3.2',
      previousCreditsValue: '',
    })
    expect(validated.courseErrors[0].grade).toBeTruthy()
    expect(validated.courseErrors[1]).toMatchObject({ credits: expect.any(String), grade: expect.any(String) })
    expect(validated.errors.previousCredits).toBeTruthy()
    expect(validated.hasErrors).toBe(true)
  })
})

describe('percentage calculator', () => {
  it('turns marks into a percentage', () => {
    expect(marksPercentage(873, 1100).percentage).toBe(79.36)
  })

  it('finds a percent of a number and a percent change', () => {
    expect(percentOf(15, 80000).result).toBe(12000)
    expect(percentChange(80000, 92000)).toMatchObject({ difference: 12000, change: 15 })
    expect(percentChange(-50, -25).change).toBe(50)
  })

  it('validates marks and a zero base', () => {
    expect(validatePercentageInputs('marks', { a: '120', b: '100' }).errors.a).toBeTruthy()
    expect(validatePercentageInputs('marks', { a: '0', b: '0' }).errors.b).toBeTruthy()
    expect(validatePercentageInputs('change', { a: '0', b: '10' }).errors.a).toBeTruthy()
    expect(validatePercentageInputs('of', { a: '1,000', b: '-5' }).errors).toEqual({})
  })
})
