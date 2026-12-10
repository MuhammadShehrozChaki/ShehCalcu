import { daysBetween, parseISODate, startOfDay } from './experience.js'

/** Weekend presets. Day numbers follow Date#getDay: 0 = Sunday, 6 = Saturday. */
export const WEEKENDS = {
  'sat-sun': { label: 'Saturday & Sunday', days: [6, 0] },
  'fri-sat': { label: 'Friday & Saturday', days: [5, 6] },
  sun: { label: 'Sunday only', days: [0] },
  fri: { label: 'Friday only', days: [5] },
  none: { label: 'No weekend', days: [] },
}

export const MAX_RANGE_DAYS = 36600

/**
 * Counts days from start to end. Both dates are included, so the same date
 * twice is one day. Holidays are a plain number subtracted from working days,
 * because only the user knows which of their holidays fall on working days.
 */
export function countWorkingDays({ startDate, endDate, weekendKey = 'sat-sun', holidays = 0 }) {
  const start = startOfDay(startDate)
  const end = startOfDay(endDate)
  const weekend = new Set(WEEKENDS[weekendKey].days)
  const totalDays = daysBetween(start, end) + 1

  // Whole weeks contribute a fixed count, the leftover days are checked one by one.
  const fullWeeks = Math.floor(totalDays / 7)
  let weekendDays = fullWeeks * weekend.size
  const startDay = start.getDay()
  for (let offset = fullWeeks * 7; offset < totalDays; offset += 1) {
    if (weekend.has((startDay + offset) % 7)) weekendDays += 1
  }

  const beforeHolidays = totalDays - weekendDays
  const holidaysUsed = Math.min(holidays, beforeHolidays)

  return {
    startDate: start,
    endDate: end,
    totalDays,
    weekendDays,
    holidays: holidaysUsed,
    workingDays: beforeHolidays - holidaysUsed,
    weeks: fullWeeks,
    extraDays: totalDays - fullWeeks * 7,
  }
}

export function validateWorkingDaysInputs({ startIso, endIso, holidaysValue }) {
  const errors = {}
  const start = startIso ? parseISODate(startIso) : null
  const end = endIso ? parseISODate(endIso) : null

  if (!startIso) errors.start = 'Please enter a start date.'
  else if (!start) errors.start = 'Please enter a valid start date.'

  if (!endIso) errors.end = 'Please enter an end date.'
  else if (!end) errors.end = 'Please enter a valid end date.'

  if (start && end) {
    const span = daysBetween(start, end)
    if (span < 0) errors.end = 'End date must be the same as or after the start date.'
    else if (span >= MAX_RANGE_DAYS) errors.end = 'Please pick a range of 100 years or less.'
  }

  let holidays = 0
  if (holidaysValue !== '' && holidaysValue != null) {
    holidays = Number(holidaysValue)
    if (!Number.isInteger(holidays) || holidays < 0 || holidays > 9999) {
      errors.holidays = 'Holidays must be a whole number from 0 to 9999.'
    }
  }

  return { errors, start, end, holidays }
}
