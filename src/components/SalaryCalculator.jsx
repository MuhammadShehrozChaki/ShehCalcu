import { useState } from 'react'
import {
  CURRENCIES,
  calculateSalaryIncrement,
  formatMoney,
  formatPercent,
  validateSalaryInputs,
} from '../lib/salary.js'
import { getTool, TOOL_IDS } from '../content/tools.js'
import { IconArrow, IconChart, IconInfo, IconRefresh } from './Icons.jsx'
import { CopyButton } from './CopyButton.jsx'
import { ToolShell } from './ToolShell.jsx'

export function SalaryCalculator({ active = true }) {
  const tool = getTool(TOOL_IDS.salary)
  const [current, setCurrent] = useState('')
  const [incrementValue, setIncrementValue] = useState('')
  const [mode, setMode] = useState('amount')
  const [currency, setCurrency] = useState('PKR')
  const [period, setPeriod] = useState('annual')
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState(null)
  const [status, setStatus] = useState('')

  function reset() {
    setCurrent('')
    setIncrementValue('')
    setMode('amount')
    setCurrency('PKR')
    setPeriod('annual')
    setErrors({})
    setResult(null)
    setStatus('Salary calculator cleared.')
  }

  function changeMode(nextMode) {
    setMode(nextMode)
    setIncrementValue('')
    setErrors({})
    setResult(null)
  }

  function onSubmit(event) {
    event.preventDefault()
    const validated = validateSalaryInputs({ current, incrementValue, mode })
    setErrors(validated.errors)
    if (Object.keys(validated.errors).length) {
      setResult(null)
      setStatus('Please fix the highlighted fields before calculating.')
      return
    }
    const nextResult = calculateSalaryIncrement({
      currentAmount: validated.currentAmount,
      incrementValue: validated.value,
      mode,
      period,
    })
    if (!nextResult.ok) {
      setErrors({ current: nextResult.error })
      setResult(null)
      return
    }
    setResult({ ...nextResult, currency })
    setStatus(
      `New salary ${formatMoney(nextResult.newAmount, currency)} after ${formatPercent(nextResult.percentage)} (${formatMoney(nextResult.amount, currency)}).`,
    )
  }

  const copyTextValue = result
    ? [
        `Current: ${formatMoney(result.currentAmount, result.currency)} (${result.period})`,
        `Increment: ${formatMoney(result.amount, result.currency)} (${formatPercent(result.percentage)})`,
        `New salary: ${formatMoney(result.newAmount, result.currency)} (${result.period})`,
        `Input mode: ${result.mode === 'percentage' ? 'Percentage' : 'Amount'}`,
        period === 'monthly'
          ? `Annualized: ${formatMoney(result.annual.current, result.currency)} → ${formatMoney(result.annual.next, result.currency)}`
          : null,
        'Amounts are not converted between currencies. Calculated in the browser with ExpCalc.',
      ]
        .filter(Boolean)
        .join('\n')
    : ''

  const incrementLabel = mode === 'percentage' ? 'Increment Percentage (%)' : 'Increment Amount'
  const incrementPlaceholder = mode === 'percentage' ? 'e.g. 10' : 'e.g. 8000'

  return (
    <ToolShell tool={tool} icon={<IconChart />} active={active}>
      <p className="sr-only" role="status">
        {status}
      </p>
      <form className="tool-form" onSubmit={onSubmit} noValidate>
        <fieldset className="segmented-field">
          <legend>Increment Type</legend>
          <div className="segmented" role="group" aria-label="Increment type">
            <button
              type="button"
              className={mode === 'amount' ? 'segment is-active' : 'segment'}
              aria-pressed={mode === 'amount'}
              onClick={() => changeMode('amount')}
            >
              Amount
            </button>
            <button
              type="button"
              className={mode === 'percentage' ? 'segment is-active' : 'segment'}
              aria-pressed={mode === 'percentage'}
              onClick={() => changeMode('percentage')}
            >
              Percentage
            </button>
          </div>
          <p className="field-hint">
            {mode === 'amount'
              ? 'Enter the increment amount, for example 8000.'
              : 'Enter your percentage, for example 10%.'}
          </p>
        </fieldset>

        <div className="field-grid-2">
          <div className="field">
            <label htmlFor="salary-current">Current Salary</label>
            <input
              id="salary-current"
              type="text"
              inputMode="decimal"
              placeholder="e.g. 80000"
              value={current}
              aria-invalid={errors.current ? true : undefined}
              aria-describedby={errors.current ? 'salary-current-error' : undefined}
              onChange={(event) => {
                setCurrent(event.target.value)
                setErrors({})
                setResult(null)
              }}
            />
            {errors.current ? (
              <p className="field-error" id="salary-current-error" role="alert">
                {errors.current}
              </p>
            ) : null}
          </div>
          <div className="field">
            <label htmlFor="salary-increment">{incrementLabel}</label>
            <input
              id="salary-increment"
              type="text"
              inputMode="decimal"
              placeholder={incrementPlaceholder}
              value={incrementValue}
              aria-invalid={errors.increment ? true : undefined}
              aria-describedby={errors.increment ? 'salary-increment-error' : undefined}
              onChange={(event) => {
                setIncrementValue(event.target.value)
                setErrors({})
                setResult(null)
              }}
            />
            {errors.increment ? (
              <p className="field-error" id="salary-increment-error" role="alert">
                {errors.increment}
              </p>
            ) : null}
          </div>
        </div>

        <div className="field-grid-2">
          <div className="field">
            <label htmlFor="salary-currency">Currency</label>
            <select
              id="salary-currency"
              value={currency}
              onChange={(event) => {
                setCurrency(event.target.value)
                setResult(null)
              }}
            >
              {CURRENCIES.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>
          <fieldset className="segmented-field">
            <legend>Salary Period</legend>
            <div className="segmented" role="group" aria-label="Salary period">
              <button
                type="button"
                className={period === 'monthly' ? 'segment is-active' : 'segment'}
                aria-pressed={period === 'monthly'}
                onClick={() => {
                  setPeriod('monthly')
                  setResult(null)
                }}
              >
                Monthly
              </button>
              <button
                type="button"
                className={period === 'annual' ? 'segment is-active' : 'segment'}
                aria-pressed={period === 'annual'}
                onClick={() => {
                  setPeriod('annual')
                  setResult(null)
                }}
              >
                Annual
              </button>
            </div>
          </fieldset>
        </div>

        <div className="calc-actions tool-actions">
          <button type="button" className="btn btn-ghost" onClick={reset}>
            <IconRefresh />
            Reset
          </button>
          <button type="submit" className="btn btn-primary btn-gradient">
            Calculate Increment
            <IconArrow size={16} />
          </button>
        </div>
      </form>

      {result ? (
        <div className="inline-result" aria-live="polite">
          <div className="inline-result-head">
            <p className="result-figure result-figure-sm">
              {formatMoney(result.newAmount, result.currency)}
            </p>
            <CopyButton text={copyTextValue} />
          </div>
          <p className="result-lead">
            New salary after {formatMoney(result.amount, result.currency)} ({formatPercent(result.percentage)})
          </p>
          <ul className="metric-grid">
            <li>
              <span className="metric-label">Previous</span>
              <span className="metric-value">{formatMoney(result.currentAmount, result.currency)}</span>
            </li>
            <li>
              <span className="metric-label">Increment</span>
              <span className="metric-value">
                {formatMoney(result.amount, result.currency)} ({formatPercent(result.percentage)})
              </span>
            </li>
          </ul>
          {result.period === 'monthly' ? (
            <p className="result-note">
              <IconInfo />
              <span>
                Annualized: {formatMoney(result.annual.current, result.currency)} →{' '}
                {formatMoney(result.annual.next, result.currency)} (
                {formatMoney(result.annual.amount, result.currency)} per year). No currency conversion is applied.
              </span>
            </p>
          ) : (
            <p className="result-note">
              <IconInfo />
              <span>Currency is used for formatting only. Values are not converted between currencies.</span>
            </p>
          )}
        </div>
      ) : (
        <p className="empty-state">
          Choose Amount or Percentage, enter your current salary and increment, then calculate the new total.
        </p>
      )}
    </ToolShell>
  )
}
