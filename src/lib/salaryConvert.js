import { parseSalaryAmount } from './salary.js'

export const PAY_PERIODS = [
  { id: 'hourly', label: 'Hourly' },
  { id: 'daily', label: 'Daily' },
  { id: 'weekly', label: 'Weekly' },
  { id: 'monthly', label: 'Monthly' },
  { id: 'annual', label: 'Annual' },
]

const WEEKS_PER_YEAR = 52

/**
 * Converts pay between periods through an annual figure.
 * A year is 52 weeks and 12 months; hourly and daily pay use the hours and
 * days worked per week. Unpaid leave and overtime are not included.
 */
export function convertSalary({ amount, period, hoursPerWeek = 40, daysPerWeek = 5 }) {
  const perYear = {
    hourly: hoursPerWeek * WEEKS_PER_YEAR,
    daily: daysPerWeek * WEEKS_PER_YEAR,
    weekly: WEEKS_PER_YEAR,
    monthly: 12,
    annual: 1,
  }
  const annual = amount * perYear[period]
  return {
    amount,
    period,
    hoursPerWeek,
    daysPerWeek,
    values: {
      hourly: annual / perYear.hourly,
      daily: annual / perYear.daily,
      weekly: annual / perYear.weekly,
      monthly: annual / perYear.monthly,
      annual,
    },
  }
}

export function validateSalaryConvertInputs({ amountValue, period, hoursValue, daysValue }) {
  const errors = {}
  const amount = parseSalaryAmount(amountValue)
  if (amountValue === '' || amountValue == null) errors.amount = 'Please enter a pay amount.'
  else if (amount == null) errors.amount = 'Please enter a number, for example 50000.'
  else if (amount <= 0) errors.amount = 'Pay must be more than 0.'
  else if (amount > 1e12) errors.amount = 'Please enter an amount below 1,000,000,000,000.'

  if (!PAY_PERIODS.some((item) => item.id === period)) errors.period = 'Choose a pay period.'

  const hoursPerWeek = Number(hoursValue)
  if (!Number.isFinite(hoursPerWeek) || hoursPerWeek <= 0 || hoursPerWeek > 168) {
    errors.hours = 'Hours per week must be more than 0 and at most 168.'
  }

  const daysPerWeek = Number(daysValue)
  if (!Number.isInteger(daysPerWeek) || daysPerWeek < 1 || daysPerWeek > 7) {
    errors.days = 'Days per week must be a whole number from 1 to 7.'
  }

  return { errors, amount, period, hoursPerWeek, daysPerWeek }
}
