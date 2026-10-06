/**
 * Calendar experience math.
 *
 * A job runs from the date of joining through the last working date, and both
 * days count. The duration is the ISO-style calendar period used by
 * java.time.Period: years, then months, then leftover days, with month lengths
 * and leap days taken from the real calendar.
 *
 * Totals merge overlapping or touching date ranges first, so shared days are
 * not counted twice. Separate jobs keep their own full durations in the
 * breakdown.
 */

const MEAN_GREGORIAN_YEAR = 365.2425

export function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

export function todayDate() {
  return startOfDay(new Date())
}

export function parseISODate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null
  const [year, month, day] = value.split('-').map(Number)
  const date = new Date(year, month - 1, day)
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null
  }
  return date
}

export function toISODate(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/** Whole calendar days from a to b. Positive when b is later. DST-safe. */
export function daysBetween(a, b) {
  const utcA = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())
  const utcB = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate())
  return Math.round((utcB - utcA) / 86400000)
}

export function addDays(date, days) {
  const next = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  next.setDate(next.getDate() + days)
  return next
}

/** Add calendar months, clamping the day to the end of shorter months. */
export function addMonthsClamped(date, months) {
  const monthIndex = date.getMonth() + months
  const year = date.getFullYear() + Math.floor(monthIndex / 12)
  const month = ((monthIndex % 12) + 12) % 12
  const dim = new Date(year, month + 1, 0).getDate()
  const day = Math.min(date.getDate(), dim)
  return new Date(year, month, day)
}

export function addPeriod(date, period) {
  const withMonths = addMonthsClamped(date, period.years * 12 + period.months)
  return addDays(withMonths, period.days)
}

/**
 * Period from start inclusive to endExclusive exclusive.
 * Mirrors java.time.LocalDate.until for end >= start.
 */
export function periodBetween(start, endExclusive) {
  let totalMonths =
    endExclusive.getFullYear() * 12 +
    endExclusive.getMonth() -
    (start.getFullYear() * 12 + start.getMonth())
  let days = endExclusive.getDate() - start.getDate()

  if (totalMonths > 0 && days < 0) {
    totalMonths -= 1
    const anchor = addMonthsClamped(start, totalMonths)
    days = daysBetween(anchor, endExclusive)
  }

  const years = Math.floor(totalMonths / 12)
  const months = totalMonths - years * 12
  return { years, months, days }
}

export function diffInclusive(start, end) {
  const from = startOfDay(start)
  const to = startOfDay(end)
  if (daysBetween(from, to) < 0) return null
  const totalDays = daysBetween(from, to) + 1
  const period = periodBetween(from, addDays(to, 1))
  return { ...period, totalDays }
}

export function mergeIntervals(intervals) {
  if (!intervals.length) return []

  const sorted = intervals
    .map((interval) => ({
      start: startOfDay(interval.start),
      end: startOfDay(interval.end),
    }))
    .sort((a, b) => daysBetween(b.start, a.start))

  const merged = [{ ...sorted[0] }]

  for (let index = 1; index < sorted.length; index += 1) {
    const current = sorted[index]
    const last = merged[merged.length - 1]
    // Touching ranges (the next job starts the day after the previous one ends)
    // are one continuous stretch of employment.
    if (daysBetween(last.end, current.start) <= 1) {
      if (daysBetween(last.end, current.end) > 0) last.end = current.end
    } else {
      merged.push({ ...current })
    }
  }

  return merged
}

export function summarizeIntervals(intervals) {
  const merged = mergeIntervals(intervals)
  const totalDays = merged.reduce(
    (sum, interval) => sum + daysBetween(interval.start, interval.end) + 1,
    0,
  )

  if (merged.length === 0) {
    return { years: 0, months: 0, days: 0, totalDays: 0, merged }
  }

  if (merged.length === 1) {
    return { ...diffInclusive(merged[0].start, merged[0].end), merged }
  }

  // Replay each real calendar period onto a neutral timeline so the combined
  // years, months, and days follow month lengths instead of a 30-day shortcut.
  const origin = new Date(2000, 0, 1)
  let cursor = origin
  for (const interval of merged) {
    cursor = addPeriod(cursor, diffInclusive(interval.start, interval.end))
  }

  return { ...periodBetween(origin, cursor), totalDays, merged }
}

export function approximateFromDays(totalDays) {
  const decimalYears = totalDays / MEAN_GREGORIAN_YEAR
  const approximateMonths = Math.round(totalDays / (MEAN_GREGORIAN_YEAR / 12))
  return { decimalYears, approximateMonths, totalDays }
}

export function calculateExperience(jobs) {
  const breakdown = jobs.map((job) => ({
    ...job,
    duration: diffInclusive(job.start, job.end),
  }))

  const grossDays = breakdown.reduce((sum, job) => sum + job.duration.totalDays, 0)
  const total = summarizeIntervals(jobs.map((job) => ({ start: job.start, end: job.end })))
  const approx = approximateFromDays(total.totalDays)

  return {
    breakdown,
    total: {
      years: total.years,
      months: total.months,
      days: total.days,
      totalDays: total.totalDays,
      ...approx,
    },
    overlapAdjusted: grossDays > total.totalDays,
  }
}
