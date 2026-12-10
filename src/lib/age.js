import { addMonthsClamped, daysBetween, parseISODate, periodBetween, startOfDay } from './experience.js'
import { nextAnniversary } from './anniversary.js'

/**
 * Age on a given date, plus an optional job age limit check.
 *
 * Age is the calendar period from the date of birth to the "age on" date,
 * the way job adverts count it on the closing date. An upper limit of N years
 * means "not more than N years": anyone older than exactly N years, 0 months
 * and 0 days is over it. The UI states this rule.
 */

export function ageOn(birthDate, asOfDate) {
  const birth = startOfDay(birthDate)
  const asOf = startOfDay(asOfDate)
  const period = periodBetween(birth, asOf)
  return { ...period, totalDays: daysBetween(birth, asOf) }
}

function compareAge(age, years) {
  if (age.years !== years) return age.years - years
  return age.months * 100 + age.days
}

export function calculateAge({ birthDate, asOfDate, minAge = null, maxAge = null }) {
  const birth = startOfDay(birthDate)
  const asOf = startOfDay(asOfDate)
  const age = ageOn(birth, asOf)
  const nextBirthday = nextAnniversary(birth, asOf)

  let limit = null
  if (minAge != null || maxAge != null) {
    const tooYoung = minAge != null && age.years < minAge
    const tooOld = maxAge != null && compareAge(age, maxAge) > 0
    limit = {
      minAge,
      maxAge,
      eligible: !tooYoung && !tooOld,
      tooYoung,
      tooOld,
      reachesMinOn: minAge != null ? addMonthsClamped(birth, minAge * 12) : null,
      passesMaxOn: maxAge != null ? addMonthsClamped(birth, maxAge * 12) : null,
      shortBy: tooYoung ? periodBetween(asOf, addMonthsClamped(birth, minAge * 12)) : null,
      overBy: tooOld ? periodBetween(addMonthsClamped(birth, maxAge * 12), asOf) : null,
    }
  }

  return {
    birthDate: birth,
    asOfDate: asOf,
    age,
    nextBirthday,
    daysToBirthday: daysBetween(asOf, nextBirthday),
    limit,
  }
}

function parseAgeLimit(value, label, errors, key) {
  if (value === '' || value == null) return null
  const number = Number(value)
  if (!Number.isInteger(number) || number < 1 || number > 100) {
    errors[key] = `${label} must be a whole number from 1 to 100.`
    return null
  }
  return number
}

export function validateAgeInputs({ birthIso, asOfIso, minValue, maxValue }) {
  const errors = {}
  const birth = birthIso ? parseISODate(birthIso) : null
  const asOf = asOfIso ? parseISODate(asOfIso) : null

  if (!birthIso) errors.birth = 'Please enter your date of birth.'
  else if (!birth) errors.birth = 'Please enter a valid date of birth.'

  if (!asOfIso) errors.asOf = 'Please enter the date to calculate age on.'
  else if (!asOf) errors.asOf = 'Please enter a valid date.'

  if (birth && asOf && daysBetween(birth, asOf) < 0) {
    errors.asOf = 'This date is before the date of birth.'
  }

  const minAge = parseAgeLimit(minValue, 'Minimum age', errors, 'min')
  const maxAge = parseAgeLimit(maxValue, 'Maximum age', errors, 'max')
  if (minAge != null && maxAge != null && minAge > maxAge) {
    errors.max = 'Maximum age must be the same as or more than the minimum age.'
  }

  return { errors, birth, asOf, minAge, maxAge }
}
