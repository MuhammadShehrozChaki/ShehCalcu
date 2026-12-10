import {
  addDays,
  daysBetween,
  diffInclusive,
  parseISODate,
  periodBetween,
  startOfDay,
  summarizeIntervals,
} from './experience.js'

/**
 * A career gap is the exclusive open interval after a job ends and before the
 * next job starts. Touching jobs (next starts the day after previous ends)
 * produce a zero-length gap. Overlapping jobs produce no gap.
 */
export function gapBetweenJobs(previousEnd, nextStart) {
  const end = startOfDay(previousEnd)
  const start = startOfDay(nextStart)
  const gapStartExclusive = end
  const gapEndExclusive = start
  const openDays = daysBetween(addDays(gapStartExclusive, 1), gapEndExclusive)

  if (openDays < 0) {
    return {
      type: 'overlap',
      years: 0,
      months: 0,
      days: 0,
      totalDays: 0,
      message: 'These dates overlap or the next job starts before the previous job ends. No career gap is reported.',
    }
  }

  if (openDays === 0) {
    return {
      type: 'none',
      years: 0,
      months: 0,
      days: 0,
      totalDays: 0,
      message: 'No gap: the next job starts the day after the previous job ends.',
    }
  }

  const firstGapDay = addDays(end, 1)
  const lastGapDay = addDays(start, -1)
  const duration = diffInclusive(firstGapDay, lastGapDay)

  return {
    type: 'gap',
    ...duration,
    firstGapDay,
    lastGapDay,
    message: null,
  }
}

export function calculateCareerGaps(transitions) {
  const gaps = transitions.map((item, index) => {
    const gap = gapBetweenJobs(item.previousEnd, item.nextStart)
    return {
      index,
      previousEnd: startOfDay(item.previousEnd),
      nextStart: startOfDay(item.nextStart),
      ...gap,
    }
  })

  const realGaps = gaps.filter((item) => item.type === 'gap')
  const totalFromSum = realGaps.reduce(
    (sum, item) => ({
      years: sum.years + item.years,
      months: sum.months + item.months,
      days: sum.days + item.days,
      totalDays: sum.totalDays + item.totalDays,
    }),
    { years: 0, months: 0, days: 0, totalDays: 0 },
  )

  // Normalize month overflow from summing separate Y/M/D periods.
  // Separate gaps have no shared calendar, so leftover days carry over as 30-day months.
  let { years, months, days, totalDays } = totalFromSum
  months += Math.floor(days / 30)
  days %= 30
  years += Math.floor(months / 12)
  months %= 12

  const timelineSpan =
    gaps.length === 0
      ? null
      : (() => {
          const earliestEnd = gaps.reduce(
            (min, item) => (daysBetween(item.previousEnd, min) > 0 ? item.previousEnd : min),
            gaps[0].previousEnd,
          )
          const latestStart = gaps.reduce(
            (max, item) => (daysBetween(max, item.nextStart) > 0 ? item.nextStart : max),
            gaps[0].nextStart,
          )
          if (daysBetween(earliestEnd, latestStart) <= 0) return null
          return periodBetween(earliestEnd, latestStart)
        })()

  return {
    gaps,
    totalGapDays: totalDays,
    totalGap: { years, months, days, totalDays },
    timelineSpan,
    hasOverlaps: gaps.some((item) => item.type === 'overlap'),
    hasGaps: realGaps.length > 0,
  }
}

export function validateTransition(transition) {
  const errors = {}
  const previousEnd = transition.previousEnd ? parseISODate(transition.previousEnd) : null
  const nextStart = transition.nextStart ? parseISODate(transition.nextStart) : null

  if (!transition.previousEnd) {
    errors.previousEnd = 'Please enter the previous job end date.'
  } else if (!previousEnd) {
    errors.previousEnd = 'Please enter a valid previous job end date.'
  }

  if (!transition.nextStart) {
    errors.nextStart = 'Please enter the next job start date.'
  } else if (!nextStart) {
    errors.nextStart = 'Please enter a valid next job start date.'
  }

  return { errors, previousEnd, nextStart }
}

export function validateTransitions(transitions) {
  return transitions.map((item) => validateTransition(item).errors)
}

export function hasTransitionErrors(errorList) {
  return errorList.some((errors) => Object.keys(errors).length > 0)
}

/** Keep summarizeIntervals available for timeline helpers without a circular import smell. */
export { summarizeIntervals }
