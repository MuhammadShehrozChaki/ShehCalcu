import { describe, expect, it } from 'vitest'
import {
  anniversaryInYear,
  calculateAnniversary,
  nextAnniversary,
  validateAnniversaryInputs,
} from './anniversary.js'
import { parseISODate } from './experience.js'

function d(iso) {
  return parseISODate(iso)
}

describe('anniversary helpers', () => {
  it('clamps Feb 29 joiners to Feb 28 in non-leap years', () => {
    expect(anniversaryInYear(d('2020-02-29'), 2021)).toEqual(d('2021-02-28'))
    expect(anniversaryInYear(d('2020-02-29'), 2024)).toEqual(d('2024-02-29'))
  })

  it('finds the next anniversary after the as-of date', () => {
    expect(nextAnniversary(d('2023-01-01'), d('2025-10-16'))).toEqual(d('2026-01-01'))
    expect(nextAnniversary(d('2023-10-01'), d('2025-09-30'))).toEqual(d('2025-10-01'))
    expect(nextAnniversary(d('2023-10-01'), d('2025-10-01'))).toEqual(d('2025-10-01'))
  })

  it('calculates service duration and countdown', () => {
    const result = calculateAnniversary({
      joiningDate: d('2023-01-01'),
      asOfDate: d('2025-10-16'),
    })
    expect(result.ok).toBe(true)
    expect(result.service).toEqual({ years: 2, months: 9, days: 15 })
    expect(result.nextAnniversary).toEqual(d('2026-01-01'))
    expect(result.daysRemaining).toBe(77)
    expect(result.daysRemaining).toBeGreaterThanOrEqual(0)
  })

  it('reports zero days remaining on the anniversary itself', () => {
    const result = calculateAnniversary({
      joiningDate: d('2020-03-15'),
      asOfDate: d('2024-03-15'),
    })
    expect(result.isAnniversaryToday).toBe(true)
    expect(result.daysRemaining).toBe(0)
    expect(result.service).toEqual({ years: 4, months: 0, days: 0 })
  })

  it('rejects a joining date after the calculation date', () => {
    const result = calculateAnniversary({
      joiningDate: d('2026-01-01'),
      asOfDate: d('2025-01-01'),
    })
    expect(result.ok).toBe(false)
  })

  it('validates empty and future joining dates', () => {
    const empty = validateAnniversaryInputs({ joiningIso: '', asOfIso: '', useToday: true })
    expect(empty.errors.joining).toBeTruthy()

    const future = validateAnniversaryInputs({
      joiningIso: '2030-01-01',
      asOfIso: '2026-01-01',
      useToday: false,
    })
    expect(future.errors.joining).toMatch(/cannot be after/i)
  })
})
