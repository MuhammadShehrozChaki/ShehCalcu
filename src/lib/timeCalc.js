const DAY_MINUTES = 24 * 60

/** "HH:MM" from <input type="time"> to minutes after midnight, or null. */
export function parseTime(value) {
  const match = /^(\d{2}):(\d{2})/.exec(value || '')
  if (!match) return null
  const hours = Number(match[1])
  const minutes = Number(match[2])
  if (hours > 23 || minutes > 59) return null
  return hours * 60 + minutes
}

export function formatClock(minutesAfterMidnight) {
  const minutes = ((minutesAfterMidnight % DAY_MINUTES) + DAY_MINUTES) % DAY_MINUTES
  const hours24 = Math.floor(minutes / 60)
  const hours12 = hours24 % 12 || 12
  const suffix = hours24 < 12 ? 'AM' : 'PM'
  return `${hours12}:${String(minutes % 60).padStart(2, '0')} ${suffix}`
}

export function formatHoursMinutes(totalMinutes) {
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60
  return `${hours} ${hours === 1 ? 'hour' : 'hours'} ${minutes} ${minutes === 1 ? 'minute' : 'minutes'}`
}

/**
 * Time from start to end, minus an unpaid break. An end time earlier than
 * the start is read as the next day (a night shift). Equal times are 0.
 */
export function timeBetween(startMinutes, endMinutes, breakMinutes = 0) {
  let span = endMinutes - startMinutes
  const overnight = span < 0
  if (overnight) span += DAY_MINUTES
  const worked = span - breakMinutes
  return {
    overnight,
    spanMinutes: span,
    breakMinutes,
    totalMinutes: worked,
    decimalHours: Math.round((worked / 60) * 100) / 100,
  }
}

/** Add (sign 1) or subtract (sign -1) hours and minutes; reports how many days it crosses. */
export function shiftTime(startMinutes, { hours = 0, minutes = 0 }, sign = 1) {
  const total = startMinutes + sign * (hours * 60 + minutes)
  return {
    resultMinutes: ((total % DAY_MINUTES) + DAY_MINUTES) % DAY_MINUTES,
    dayOffset: Math.floor(total / DAY_MINUTES),
  }
}

function whole(value, label, max, errors, key) {
  if (value === '' || value == null) return 0
  const number = Number(value)
  if (!Number.isInteger(number) || number < 0 || number > max) {
    errors[key] = `${label} must be a whole number from 0 to ${max}.`
    return 0
  }
  return number
}

export function validateBetweenInputs({ startValue, endValue, breakValue }) {
  const errors = {}
  const start = parseTime(startValue)
  const end = parseTime(endValue)
  if (start == null) errors.start = 'Please enter a start time.'
  if (end == null) errors.end = 'Please enter an end time.'
  const breakMinutes = whole(breakValue, 'Break', 1439, errors, 'break')
  if (start != null && end != null && !errors.break) {
    const span = timeBetween(start, end).spanMinutes
    if (breakMinutes > span) errors.break = 'The break is longer than the time between start and end.'
  }
  return { errors, start, end, breakMinutes }
}

export function validateShiftTimeInputs({ startValue, hoursValue, minutesValue }) {
  const errors = {}
  const start = parseTime(startValue)
  if (start == null) errors.start = 'Please enter a start time.'
  const hours = whole(hoursValue, 'Hours', 9999, errors, 'hours')
  const minutes = whole(minutesValue, 'Minutes', 59, errors, 'minutes')
  if (!errors.hours && !errors.minutes && !hours && !minutes) {
    errors.hours = 'Please enter hours or minutes to add or subtract.'
  }
  return { errors, start, hours, minutes }
}
