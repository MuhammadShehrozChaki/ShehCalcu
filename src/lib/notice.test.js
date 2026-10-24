import { describe, expect, it } from 'vitest'
import { addWorkingDays, calculateNoticePeriod, validateNoticeInputs } from './notice.js'
import { parseISODate } from './experience.js'

function d(iso) {
  return parseISODate(iso)
}

describe('notice period', () => {
  it('adds calendar days with resignation as day 0', () => {
    const result = calculateNoticePeriod({
      resignationDate: d('2026-01-01'),
      amount: 30,
      unit: 'days',
      mode: 'calendar',
    })
    expect(result.lastWorkingDay).toEqual(d('2026-01-31'))
    expect(result.totalCalendarDays).toBe(30)
  })

  it('supports weeks and months', () => {
    expect(
      calculateNoticePeriod({
        resignationDate: d('2026-01-01'),
        amount: 2,
        unit: 'weeks',
        mode: 'calendar',
      }).lastWorkingDay,
    ).toEqual(d('2026-01-15'))

    expect(
      calculateNoticePeriod({
        resignationDate: d('2026-01-31'),
        amount: 1,
        unit: 'months',
        mode: 'calendar',
      }).lastWorkingDay,
    ).toEqual(d('2026-02-28'))
  })

  it('skips weekends for working-day mode', () => {
    // Friday + 1 working day => Monday
    expect(addWorkingDays(d('2026-01-02'), 1)).toEqual(d('2026-01-05'))
    const result = calculateNoticePeriod({
      resignationDate: d('2026-01-02'),
      amount: 5,
      unit: 'days',
      mode: 'working',
    })
    expect(result.lastWorkingDay).toEqual(d('2026-01-09'))
  })

  it('handles leap-day month boundaries', () => {
    expect(
      calculateNoticePeriod({
        resignationDate: d('2024-01-31'),
        amount: 1,
        unit: 'months',
        mode: 'calendar',
      }).lastWorkingDay,
    ).toEqual(d('2024-02-29'))
  })

  it('validates amount and resignation date', () => {
    expect(validateNoticeInputs({ resignationIso: '', amountValue: '30', unit: 'days', mode: 'calendar' }).errors.resignation).toBeTruthy()
    expect(validateNoticeInputs({ resignationIso: '2026-01-01', amountValue: '0', unit: 'days', mode: 'calendar' }).errors.amount).toBeTruthy()
    expect(validateNoticeInputs({ resignationIso: '2026-01-01', amountValue: '400', unit: 'days', mode: 'calendar' }).errors.amount).toMatch(/365/)
  })
})
