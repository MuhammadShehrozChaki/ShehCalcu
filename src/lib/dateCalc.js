import { addDays, addMonthsClamped, daysBetween, parseISODate, periodBetween, startOfDay } from './experience.js'

export const MIN_YEAR = 1900

export const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

/**
 * Difference between two dates. By default the end date is not counted
 * (1 Jan to 2 Jan is 1 day); includeEnd counts it as well. If the end is
 * before the start the dates are swapped and `swapped` is set.
 */
export function dateDifference(startDate, endDate, includeEnd = false) {
  let start = startOfDay(startDate)
  let end = startOfDay(endDate)
  const swapped = daysBetween(start, end) < 0
  if (swapped) [start, end] = [end, start]
  const endExclusive = includeEnd ? addDays(end, 1) : end
  const totalDays = daysBetween(start, endExclusive)
  return {
    start,
    end,
    swapped,
    includeEnd,
    ...periodBetween(start, endExclusive),
    totalDays,
    weeks: Math.floor(totalDays / 7),
    weekDays: totalDays % 7,
  }
}

/** Add (sign 1) or subtract (sign -1) years, months, weeks and days. Months clamp to month end. */
export function shiftDate(date, { years = 0, months = 0, weeks = 0, days = 0 }, sign = 1) {
  const withMonths = addMonthsClamped(startOfDay(date), sign * (years * 12 + months))
  const result = addDays(withMonths, sign * (weeks * 7 + days))
  return { result, weekday: WEEKDAYS[result.getDay()] }
}

function readDate(iso, key, label, errors) {
  if (!iso) {
    errors[key] = `Please enter ${label}.`
    return null
  }
  // Date() reads years below 100 as 19xx, so very old dates are refused up front.
  if (Number(iso.slice(0, 4)) < MIN_YEAR) {
    errors[key] = `Please pick a date from the year ${MIN_YEAR} onwards.`
    return null
  }
  const date = parseISODate(iso)
  if (!date) errors[key] = `Please enter a valid ${label.replace(/^(an?|the) /, '')}.`
  return date
}

export function validateDifferenceInputs({ startIso, endIso }) {
  const errors = {}
  const start = readDate(startIso, 'start', 'a start date', errors)
  const end = readDate(endIso, 'end', 'an end date', errors)
  return { errors, start, end }
}

function amount(value, label, max, errors, key) {
  if (value === '' || value == null) return 0
  const number = Number(value)
  if (!Number.isInteger(number) || number < 0 || number > max) {
    errors[key] = `${label} must be a whole number from 0 to ${max.toLocaleString('en-US')}.`
    return 0
  }
  return number
}

export function validateShiftInputs({ dateIso, yearsValue, monthsValue, weeksValue, daysValue, sign }) {
  const errors = {}
  const date = readDate(dateIso, 'date', 'a date', errors)
  const parts = {
    years: amount(yearsValue, 'Years', 1000, errors, 'years'),
    months: amount(monthsValue, 'Months', 12000, errors, 'months'),
    weeks: amount(weeksValue, 'Weeks', 52000, errors, 'weeks'),
    days: amount(daysValue, 'Days', 365000, errors, 'days'),
  }
  if (!Object.keys(errors).length && !parts.years && !parts.months && !parts.weeks && !parts.days) {
    errors.years = 'Please enter at least one of years, months, weeks or days.'
  }
  if (date && !Object.keys(errors).length) {
    const year = shiftDate(date, parts, sign).result.getFullYear()
    if (year < MIN_YEAR || year > 9999) {
      errors.years = `The result must fall between the years ${MIN_YEAR} and 9999.`
    }
  }
  return { errors, date, parts }
}
