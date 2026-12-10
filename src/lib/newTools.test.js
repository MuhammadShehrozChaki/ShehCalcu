import { describe, expect, it } from 'vitest'
import { calculateAge, validateAgeInputs } from './age.js'
import { cgpaToPercentage, validateCgpaInputs } from './cgpa.js'
import { fromDecimalYears, toDecimalYears, validateToDecimalInputs } from './decimalExperience.js'
import { addDays, daysBetween, parseISODate } from './experience.js'
import { convertSalary, validateSalaryConvertInputs } from './salaryConvert.js'
import { countWorkingDays, validateWorkingDaysInputs } from './workingDays.js'

const d = parseISODate

describe('age calculator', () => {
  it('handles a leap-day birthday', () => {
    const result = calculateAge({ birthDate: d('2000-02-29'), asOfDate: d('2026-12-11') })
    expect(result.age).toMatchObject({ years: 26, months: 9, days: 12 })
    expect(result.nextBirthday).toEqual(d('2027-02-28'))
  })

  it('allows exactly the upper age limit and rejects one day over', () => {
    const onDay = calculateAge({ birthDate: d('1996-01-10'), asOfDate: d('2026-01-10'), minAge: 18, maxAge: 30 })
    expect(onDay.limit.eligible).toBe(true)
    const dayAfter = calculateAge({ birthDate: d('1996-01-10'), asOfDate: d('2026-01-11'), minAge: 18, maxAge: 30 })
    expect(dayAfter.limit.tooOld).toBe(true)
    expect(dayAfter.limit.overBy).toMatchObject({ years: 0, months: 0, days: 1 })
  })

  it('reports how long until the minimum age', () => {
    const result = calculateAge({ birthDate: d('2010-06-01'), asOfDate: d('2026-12-01'), minAge: 18 })
    expect(result.limit.tooYoung).toBe(true)
    expect(result.limit.shortBy).toMatchObject({ years: 1, months: 6, days: 0 })
    expect(result.limit.reachesMinOn).toEqual(d('2028-06-01'))
  })

  it('validates dates and limits', () => {
    expect(validateAgeInputs({ birthIso: '2020-01-01', asOfIso: '2019-01-01' }).errors.asOf).toBeTruthy()
    expect(validateAgeInputs({ birthIso: '2000-01-01', asOfIso: '2026-01-01', minValue: '30', maxValue: '20' }).errors.max).toBeTruthy()
    expect(validateAgeInputs({ birthIso: '2000-01-01', asOfIso: '2026-01-01', minValue: '2.5' }).errors.min).toBeTruthy()
  })
})

describe('working days', () => {
  it('counts a Monday to Sunday week', () => {
    const result = countWorkingDays({ startDate: d('2026-12-07'), endDate: d('2026-12-13') })
    expect(result).toMatchObject({ totalDays: 7, weekendDays: 2, workingDays: 5 })
  })

  it('counts the same day once', () => {
    const result = countWorkingDays({ startDate: d('2026-12-12'), endDate: d('2026-12-12') })
    expect(result).toMatchObject({ totalDays: 1, weekendDays: 1, workingDays: 0 })
  })

  it('uses the chosen weekend and subtracts holidays', () => {
    const gulf = countWorkingDays({ startDate: d('2026-12-07'), endDate: d('2026-12-20'), weekendKey: 'fri-sat', holidays: 2 })
    expect(gulf).toMatchObject({ totalDays: 14, weekendDays: 4, holidays: 2, workingDays: 8 })
  })

  it('matches a day-by-day count over a long range', () => {
    const start = d('1990-03-15')
    const end = d('2026-11-02')
    let expected = 0
    for (let offset = 0; offset <= daysBetween(start, end); offset += 1) {
      const day = addDays(start, offset).getDay()
      if (day !== 0 && day !== 6) expected += 1
    }
    expect(countWorkingDays({ startDate: start, endDate: end }).workingDays).toBe(expected)
  })

  it('rejects an end date before the start', () => {
    expect(validateWorkingDaysInputs({ startIso: '2026-02-01', endIso: '2026-01-01' }).errors.end).toBeTruthy()
  })
})

describe('salary converter', () => {
  it('converts monthly pay to every period', () => {
    const { values } = convertSalary({ amount: 6000, period: 'monthly', hoursPerWeek: 40, daysPerWeek: 5 })
    expect(values.annual).toBe(72000)
    expect(values.weekly).toBeCloseTo(1384.62, 2)
    expect(values.daily).toBeCloseTo(276.92, 2)
    expect(values.hourly).toBeCloseTo(34.62, 2)
  })

  it('round-trips hourly pay', () => {
    const { values } = convertSalary({ amount: 25, period: 'hourly', hoursPerWeek: 40, daysPerWeek: 5 })
    expect(values.annual).toBe(52000)
    expect(values.hourly).toBe(25)
  })

  it('validates inputs', () => {
    const { errors } = validateSalaryConvertInputs({ amountValue: '0', period: 'monthly', hoursValue: '200', daysValue: '8' })
    expect(Object.keys(errors).sort()).toEqual(['amount', 'days', 'hours'])
  })
})

describe('CGPA to percentage', () => {
  it('uses the ratio by default', () => {
    expect(cgpaToPercentage({ cgpa: 3.2, scale: 4 }).percentage).toBeCloseTo(80)
  })

  it('applies the CBSE rule on the 10-point scale', () => {
    expect(cgpaToPercentage({ cgpa: 8.6, scale: 10, formula: 'cbse' }).percentage).toBeCloseTo(81.7)
  })

  it('rejects a CGPA above the scale and CBSE on a 4-point scale', () => {
    expect(validateCgpaInputs({ cgpaValue: '4.5', scale: 4, formula: 'ratio' }).errors.cgpa).toBeTruthy()
    expect(validateCgpaInputs({ cgpaValue: '3.6', scale: 4, formula: 'cbse' }).errors.formula).toBeTruthy()
  })
})

describe('decimal experience', () => {
  it('turns years and months into decimal years', () => {
    expect(toDecimalYears({ years: 3, months: 6 })).toEqual({ decimalYears: 3.5, totalMonths: 42 })
  })

  it('turns decimal years back into years and months', () => {
    expect(fromDecimalYears(4.75)).toEqual({ years: 4, months: 9, totalMonths: 57 })
  })

  it('needs at least one value and months under 12', () => {
    expect(validateToDecimalInputs({ yearsValue: '', monthsValue: '', daysValue: '' }).errors.years).toBeTruthy()
    expect(validateToDecimalInputs({ yearsValue: '1', monthsValue: '12', daysValue: '' }).errors.months).toBeTruthy()
  })
})
