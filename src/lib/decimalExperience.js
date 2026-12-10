/**
 * Experience as decimal years, and back.
 *
 * Months count as twelfths of a year. Days use the average month length
 * (365.2425 / 12 days), so 3 years 6 months is exactly 3.5 years.
 */

const DAYS_PER_MONTH = 365.2425 / 12

function round(value, digits) {
  const factor = 10 ** digits
  return Math.round(value * factor) / factor
}

export function toDecimalYears({ years = 0, months = 0, days = 0 }) {
  const totalMonths = years * 12 + months + days / DAYS_PER_MONTH
  return {
    decimalYears: round(totalMonths / 12, 2),
    totalMonths: round(totalMonths, 1),
  }
}

export function fromDecimalYears(decimalYears) {
  const totalMonths = Math.round(decimalYears * 12)
  return {
    years: Math.floor(totalMonths / 12),
    months: totalMonths % 12,
    totalMonths,
  }
}

function wholeNumber(value, label, max, errors, key) {
  if (value === '' || value == null) return 0
  const number = Number(value)
  if (!Number.isInteger(number) || number < 0 || number > max) {
    errors[key] = `${label} must be a whole number from 0 to ${max}.`
    return 0
  }
  return number
}

export function validateToDecimalInputs({ yearsValue, monthsValue, daysValue }) {
  const errors = {}
  const years = wholeNumber(yearsValue, 'Years', 80, errors, 'years')
  const months = wholeNumber(monthsValue, 'Months', 11, errors, 'months')
  const days = wholeNumber(daysValue, 'Days', 30, errors, 'days')
  if (!Object.keys(errors).length && years === 0 && months === 0 && days === 0) {
    errors.years = 'Please enter at least one of years, months or days.'
  }
  return { errors, years, months, days }
}

export function validateFromDecimalInputs({ decimalValue }) {
  const errors = {}
  const raw = String(decimalValue ?? '').trim()
  const decimalYears = Number(raw)
  if (!raw) errors.decimal = 'Please enter years as a decimal, for example 4.75.'
  else if (!/^\d+(\.\d+)?$/.test(raw)) errors.decimal = 'Please enter a number, for example 4.75.'
  else if (decimalYears <= 0 || decimalYears > 80) {
    errors.decimal = 'Years must be more than 0 and at most 80.'
  }
  return { errors, decimalYears }
}
