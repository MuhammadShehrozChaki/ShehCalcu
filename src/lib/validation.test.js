import { describe, expect, it } from 'vitest'
import { parseISODate } from './experience.js'
import { hasErrors, validateCompanies } from './validation.js'

const today = parseISODate('2026-10-06')

function company(overrides = {}) {
  return {
    company: 'ABC Ltd.',
    doj: '2024-02-26',
    lwd: '2026-02-20',
    present: false,
    ...overrides,
  }
}

describe('validateCompanies', () => {
  it('accepts a complete past job', () => {
    const errors = validateCompanies([company()], today)
    expect(hasErrors(errors)).toBe(false)
  })

  it('accepts a current job without a last working date', () => {
    const errors = validateCompanies([company({ lwd: '', present: true })], today)
    expect(hasErrors(errors)).toBe(false)
  })

  it('allows an empty company name', () => {
    const errors = validateCompanies([company({ company: '   ' })], today)
    expect(errors[0].company).toBeUndefined()
    expect(hasErrors(errors)).toBe(false)
  })

  it('rejects an overly long company name', () => {
    const errors = validateCompanies([company({ company: 'A'.repeat(101) })], today)
    expect(errors[0].company).toBe('Please use 100 characters or fewer for the company name.')
  })

  it('requires a joining date', () => {
    const errors = validateCompanies([company({ doj: '' })], today)
    expect(errors[0].doj).toBe('Please enter a joining date.')
  })

  it('rejects a future joining date', () => {
    const errors = validateCompanies([company({ doj: '2026-10-07', lwd: '2026-10-07' })], today)
    expect(errors[0].doj).toBe('Joining date cannot be in the future.')
  })

  it('rejects an impossible calendar date', () => {
    const errors = validateCompanies([company({ doj: '2023-02-31' })], today)
    expect(errors[0].doj).toBe('Please enter a valid joining date.')
  })

  it('requires a last working date when Present is off', () => {
    const errors = validateCompanies([company({ lwd: '' })], today)
    expect(errors[0].lwd).toBe('Please enter a last working date, or select Present.')
  })

  it('rejects a last working date before the joining date', () => {
    const errors = validateCompanies([company({ lwd: '2024-02-25' })], today)
    expect(errors[0].lwd).toBe('Last working date cannot be earlier than the joining date.')
  })

  it('rejects a future last working date', () => {
    const errors = validateCompanies([company({ lwd: '2026-12-01' })], today)
    expect(errors[0].lwd).toBe('Last working date cannot be in the future.')
  })

  it('allows a joining date of today for a present job', () => {
    const errors = validateCompanies(
      [company({ doj: '2026-10-06', lwd: '', present: true })],
      today,
    )
    expect(hasErrors(errors)).toBe(false)
  })
})
