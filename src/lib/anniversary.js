import {
  addDays,
  addMonthsClamped,
  daysBetween,
  parseISODate,
  periodBetween,
  startOfDay,
  todayDate,
} from './experience.js'

/**
 * Anniversary on the joining month/day in a given year.
 * Feb 29 joiners use Feb 28 in non-leap years.
 */
export function anniversaryInYear(joiningDate, year) {
  const month = joiningDate.getMonth()
  const day = joiningDate.getDate()
  if (month === 1 && day === 29) {
    const feb29 = new Date(year, 1, 29)
    if (feb29.getMonth() === 1 && feb29.getDate() === 29) return feb29
    return new Date(year, 1, 28)
  }
  return new Date(year, month, day)
}

export function nextAnniversary(joiningDate, asOf) {
  const from = startOfDay(joiningDate)
  const on = startOfDay(asOf)
  let candidate = anniversaryInYear(from, on.getFullYear())
  if (daysBetween(on, candidate) < 0) {
    candidate = anniversaryInYear(from, on.getFullYear() + 1)
  }
  return candidate
}

export function completedYearsOn(joiningDate, asOf) {
  const from = startOfDay(joiningDate)
  const on = startOfDay(asOf)
  let years = on.getFullYear() - from.getFullYear()
  const anniversaryThisYear = anniversaryInYear(from, on.getFullYear())
  if (daysBetween(on, anniversaryThisYear) > 0) years -= 1
  return Math.max(0, years)
}

/**
 * Service duration is the exclusive calendar period from joining through as-of
 * (joining day starts service; as-of is the reference day, not an extra day).
 */
export function calculateAnniversary({ joiningDate, asOfDate }) {
  const joining = startOfDay(joiningDate)
  const asOf = startOfDay(asOfDate ?? todayDate())

  if (daysBetween(joining, asOf) < 0) {
    return {
      ok: false,
      error: 'Joining date is in the future relative to the calculation date.',
    }
  }

  const service = periodBetween(joining, asOf)
  const next = nextAnniversary(joining, asOf)
  const daysRemaining = Math.max(0, daysBetween(asOf, next))
  const milestoneYears = completedYearsOn(joining, next)
  const isAnniversaryToday = daysRemaining === 0

  return {
    ok: true,
    service,
    nextAnniversary: next,
    daysRemaining,
    milestoneYears,
    isAnniversaryToday,
    message: isAnniversaryToday
      ? `Today is the ${ordinal(milestoneYears)} work anniversary.`
      : `Next milestone: ${ordinal(milestoneYears)} work anniversary on the date shown below.`,
  }
}

export function validateAnniversaryInputs({ joiningIso, asOfIso, useToday }) {
  const errors = {}
  const joining = joiningIso ? parseISODate(joiningIso) : null

  if (!joiningIso) {
    errors.joining = 'Please enter a joining date.'
  } else if (!joining) {
    errors.joining = 'Please enter a valid joining date.'
  } else if (joining.getFullYear() < 1950) {
    errors.joining = 'Please enter a joining date in 1950 or later.'
  }

  let asOf = todayDate()
  if (!useToday) {
    asOf = asOfIso ? parseISODate(asOfIso) : null
    if (!asOfIso) {
      errors.asOf = 'Please enter a calculation date, or choose Today.'
    } else if (!asOf) {
      errors.asOf = 'Please enter a valid calculation date.'
    }
  }

  if (joining && asOf && daysBetween(joining, asOf) < 0) {
    errors.joining = 'Joining date cannot be after the calculation date.'
  }

  return { errors, joining, asOf }
}

function ordinal(n) {
  const value = Math.max(0, n)
  const mod100 = value % 100
  if (mod100 >= 11 && mod100 <= 13) return `${value}th`
  switch (value % 10) {
    case 1:
      return `${value}st`
    case 2:
      return `${value}nd`
    case 3:
      return `${value}rd`
    default:
      return `${value}th`
  }
}

export function addYearsClamped(date, years) {
  return addMonthsClamped(date, years * 12)
}

export { addDays }
