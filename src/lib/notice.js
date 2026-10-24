import { addDays, addMonthsClamped, daysBetween, parseISODate, startOfDay } from './experience.js'

/**
 * Counting convention (documented in the UI):
 * - The resignation date is day 0 (not counted as a completed notice day).
 * - The last working day is N calendar days or N working days after resignation.
 * - Employers may count differently; public holidays and contracts can change the date.
 */

export function isWeekend(date, weekendDays = [0, 6]) {
  return weekendDays.includes(date.getDay())
}

export function addWorkingDays(start, count, weekendDays = [0, 6]) {
  let cursor = startOfDay(start)
  let remaining = count
  while (remaining > 0) {
    cursor = addDays(cursor, 1)
    if (!isWeekend(cursor, weekendDays)) remaining -= 1
  }
  return cursor
}

export function addNoticeDuration(start, { amount, unit, mode, weekendDays }) {
  const from = startOfDay(start)
  if (unit === 'months') {
    // Month-based notice always uses calendar months, then optionally
    // rolls forward to a working day when working-day mode is selected.
    let end = addMonthsClamped(from, amount)
    if (mode === 'working') {
      while (isWeekend(end, weekendDays)) end = addDays(end, 1)
    }
    return end
  }

  const dayCount = unit === 'weeks' ? amount * 7 : amount
  if (mode === 'working') {
    return addWorkingDays(from, dayCount, weekendDays)
  }
  return addDays(from, dayCount)
}

export function calculateNoticePeriod({
  resignationDate,
  amount,
  unit = 'days',
  mode = 'calendar',
  weekendDays = [0, 6],
}) {
  const resignation = startOfDay(resignationDate)
  const lastWorkingDay = addNoticeDuration(resignation, { amount, unit, mode, weekendDays })
  const totalCalendarDays = daysBetween(resignation, lastWorkingDay)

  return {
    ok: true,
    resignationDate: resignation,
    noticeStartDate: resignation,
    lastWorkingDay,
    totalCalendarDays,
    amount,
    unit,
    mode,
    convention:
      'Resignation date is day 0. The last working day is the date after the full notice period has elapsed.',
  }
}

export function validateNoticeInputs({ resignationIso, amountValue, unit, mode }) {
  const errors = {}
  const resignation = resignationIso ? parseISODate(resignationIso) : null

  if (!resignationIso) {
    errors.resignation = 'Please enter a resignation date.'
  } else if (!resignation) {
    errors.resignation = 'Please enter a valid resignation date.'
  }

  const amount = Number(amountValue)
  if (amountValue === '' || amountValue == null) {
    errors.amount = 'Please enter the notice period length.'
  } else if (!Number.isFinite(amount) || !Number.isInteger(amount) || amount < 1) {
    errors.amount = 'Notice period must be a whole number of at least 1.'
  } else if (amount > 365 && unit === 'days') {
    errors.amount = 'Please enter 365 days or fewer.'
  } else if (amount > 52 && unit === 'weeks') {
    errors.amount = 'Please enter 52 weeks or fewer.'
  } else if (amount > 24 && unit === 'months') {
    errors.amount = 'Please enter 24 months or fewer.'
  }

  if (!['days', 'weeks', 'months'].includes(unit)) {
    errors.unit = 'Choose days, weeks, or months.'
  }
  if (!['calendar', 'working'].includes(mode)) {
    errors.mode = 'Choose calendar days or working days.'
  }

  return { errors, resignation, amount }
}
