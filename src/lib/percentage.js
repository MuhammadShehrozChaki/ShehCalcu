const round2 = (value) => Math.round(value * 100) / 100

export function marksPercentage(obtained, total) {
  return { obtained, total, percentage: round2((obtained / total) * 100) }
}

export function percentOf(percent, value) {
  return { percent, value, result: round2((percent / 100) * value) }
}

export function percentChange(from, to) {
  const change = ((to - from) / Math.abs(from)) * 100
  return { from, to, difference: round2(to - from), change: round2(change) }
}

function readNumber(value, label, errors, key, { allowNegative = false } = {}) {
  const raw = String(value ?? '').trim().replace(/,/g, '')
  if (!raw) {
    errors[key] = `Please enter ${label}.`
    return null
  }
  const pattern = allowNegative ? /^-?\d+(\.\d+)?$/ : /^\d+(\.\d+)?$/
  if (!pattern.test(raw)) {
    errors[key] = `Please enter a number for ${label}.`
    return null
  }
  const number = Number(raw)
  if (Math.abs(number) > 1e12) {
    errors[key] = `Please enter ${label} below 1,000,000,000,000.`
    return null
  }
  return number
}

export function validatePercentageInputs(mode, values) {
  const errors = {}
  if (mode === 'marks') {
    const obtained = readNumber(values.a, 'obtained marks', errors, 'a')
    const total = readNumber(values.b, 'total marks', errors, 'b')
    if (total === 0) errors.b = 'Total marks must be more than 0.'
    else if (obtained != null && total != null && obtained > total) {
      errors.a = 'Obtained marks cannot be more than total marks.'
    }
    return { errors, a: obtained, b: total }
  }
  if (mode === 'of') {
    const percent = readNumber(values.a, 'the percentage', errors, 'a')
    const value = readNumber(values.b, 'the number', errors, 'b', { allowNegative: true })
    return { errors, a: percent, b: value }
  }
  const from = readNumber(values.a, 'the old value', errors, 'a', { allowNegative: true })
  const to = readNumber(values.b, 'the new value', errors, 'b', { allowNegative: true })
  if (from === 0) errors.a = 'The old value cannot be 0: a change from 0 has no percentage.'
  return { errors, a: from, b: to }
}
