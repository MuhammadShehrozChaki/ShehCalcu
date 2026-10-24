export const CURRENCIES = [
  { code: 'USD', label: 'US Dollar (USD)', locale: 'en-US' },
  { code: 'EUR', label: 'Euro (EUR)', locale: 'de-DE' },
  { code: 'GBP', label: 'British Pound (GBP)', locale: 'en-GB' },
  { code: 'INR', label: 'Indian Rupee (INR)', locale: 'en-IN' },
  { code: 'AUD', label: 'Australian Dollar (AUD)', locale: 'en-AU' },
  { code: 'CAD', label: 'Canadian Dollar (CAD)', locale: 'en-CA' },
  { code: 'SGD', label: 'Singapore Dollar (SGD)', locale: 'en-SG' },
  { code: 'JPY', label: 'Japanese Yen (JPY)', locale: 'ja-JP' },
  { code: 'AED', label: 'UAE Dirham (AED)', locale: 'en-AE' },
  { code: 'PKR', label: 'Pakistani Rupee (PKR)', locale: 'en-PK' },
]

export function parseSalaryAmount(value) {
  if (typeof value !== 'string' && typeof value !== 'number') return null
  const raw = String(value).trim().replace(/,/g, '')
  if (!raw) return null
  if (!/^-?\d+(\.\d+)?$/.test(raw)) return null
  const amount = Number(raw)
  if (!Number.isFinite(amount)) return null
  return amount
}

/**
 * mode:
 * - 'amount'     → incrementValue is rupees/dollars added to current
 * - 'percentage' → incrementValue is percent raise on current
 * - 'newSalary'  → incrementValue is the absolute new salary (legacy/compare mode)
 */
export function validateSalaryInputs({ current, incrementValue, mode = 'amount' }) {
  const errors = {}
  const currentAmount = parseSalaryAmount(current)
  const value = parseSalaryAmount(incrementValue)

  if (current === '' || current == null) {
    errors.current = 'Please enter the current salary.'
  } else if (currentAmount === null) {
    errors.current = 'Please enter a valid number for the current salary.'
  } else if (currentAmount < 0) {
    errors.current = 'Current salary cannot be negative.'
  } else if (currentAmount === 0) {
    errors.current = 'Current salary must be greater than zero to calculate a percentage.'
  }

  const valueLabel =
    mode === 'percentage' ? 'increment percentage' : mode === 'newSalary' ? 'new salary' : 'increment amount'

  if (incrementValue === '' || incrementValue == null) {
    errors.increment =
      mode === 'percentage'
        ? 'Please enter the increment percentage.'
        : mode === 'newSalary'
          ? 'Please enter the new salary.'
          : 'Please enter the increment amount.'
  } else if (value === null) {
    errors.increment = `Please enter a valid number for the ${valueLabel}.`
  } else if (mode === 'newSalary' && value < 0) {
    errors.increment = 'New salary cannot be negative.'
  } else if (mode === 'amount' && currentAmount != null && currentAmount + value < 0) {
    errors.increment = 'Increment amount cannot reduce salary below zero.'
  } else if (mode === 'percentage' && currentAmount != null && currentAmount * (1 + value / 100) < 0) {
    errors.increment = 'Percentage cannot reduce salary below zero.'
  }

  return { errors, currentAmount, value }
}

/**
 * Amount mode: New = Current + Increment Amount
 * Percentage mode: New = Current × (1 + Percentage / 100)
 * New-salary mode: Increment = New − Current
 */
export function calculateSalaryIncrement({
  currentAmount,
  incrementValue,
  mode = 'amount',
  period = 'monthly',
}) {
  if (!Number.isFinite(currentAmount) || !Number.isFinite(incrementValue)) {
    return { ok: false, error: 'Invalid salary amounts.' }
  }
  if (currentAmount === 0) {
    return { ok: false, error: 'Cannot calculate a percentage when current salary is zero.' }
  }

  let amount
  let percentage
  let newAmount

  if (mode === 'percentage') {
    percentage = incrementValue
    amount = (currentAmount * percentage) / 100
    newAmount = currentAmount + amount
  } else if (mode === 'newSalary') {
    newAmount = incrementValue
    amount = newAmount - currentAmount
    percentage = (amount / currentAmount) * 100
  } else {
    // amount (default)
    amount = incrementValue
    newAmount = currentAmount + amount
    percentage = (amount / currentAmount) * 100
  }

  if (newAmount < 0) {
    return { ok: false, error: 'Resulting salary cannot be negative.' }
  }

  const factor = period === 'annual' ? 1 : 12

  return {
    ok: true,
    mode,
    amount,
    percentage,
    currentAmount,
    newAmount,
    period,
    annual: {
      current: currentAmount * factor,
      next: newAmount * factor,
      amount: amount * factor,
    },
    direction: amount > 0 ? 'increase' : amount < 0 ? 'decrease' : 'unchanged',
  }
}

export function formatMoney(amount, currencyCode, locale = 'en-US') {
  const currency = CURRENCIES.find((item) => item.code === currencyCode)
  const resolvedLocale = currency?.locale || locale
  try {
    return new Intl.NumberFormat(resolvedLocale, {
      style: 'currency',
      currency: currencyCode,
      maximumFractionDigits: currencyCode === 'JPY' ? 0 : 2,
    }).format(amount)
  } catch {
    return `${currencyCode} ${amount.toFixed(2)}`
  }
}

export function formatPercent(value) {
  const abs = Math.abs(value)
  const digits = abs >= 100 ? 1 : 2
  const formatted = value.toFixed(digits)
  return `${value > 0 ? '+' : ''}${formatted}%`
}
