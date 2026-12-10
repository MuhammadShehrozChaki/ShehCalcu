import { useState } from 'react'
import {
  fromDecimalYears,
  toDecimalYears,
  validateFromDecimalInputs,
  validateToDecimalInputs,
} from '../lib/decimalExperience.js'
import { getTool, TOOL_IDS } from '../content/tools.js'
import { Field, FormActions, InlineResult, Segmented } from './FormBits.jsx'
import { IconDecimal } from './Icons.jsx'
import { ToolShell } from './ToolShell.jsx'

const EMPTY = { years: '', months: '', days: '', decimal: '' }

function plural(count, word) {
  return `${count} ${word}${count === 1 ? '' : 's'}`
}

export function DecimalExperienceCalculator({ active = true }) {
  const tool = getTool(TOOL_IDS.decimal)
  const [mode, setMode] = useState('toDecimal')
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState(null)
  const [status, setStatus] = useState('')

  function update(key) {
    return (event) => {
      setValues((current) => ({ ...current, [key]: event.target.value }))
      setErrors({})
      setResult(null)
    }
  }

  function reset() {
    setValues(EMPTY)
    setErrors({})
    setResult(null)
    setStatus('Decimal experience calculator cleared.')
  }

  function onSubmit(event) {
    event.preventDefault()
    if (mode === 'toDecimal') {
      const validated = validateToDecimalInputs({
        yearsValue: values.years,
        monthsValue: values.months,
        daysValue: values.days,
      })
      setErrors(validated.errors)
      if (Object.keys(validated.errors).length) {
        setResult(null)
        setStatus('Please fix the highlighted fields before converting.')
        return
      }
      const next = toDecimalYears(validated)
      setResult({ mode, input: validated, ...next })
      setStatus(`${next.decimalYears} years.`)
      return
    }

    const validated = validateFromDecimalInputs({ decimalValue: values.decimal })
    setErrors(validated.errors)
    if (Object.keys(validated.errors).length) {
      setResult(null)
      setStatus('Please fix the highlighted fields before converting.')
      return
    }
    const next = fromDecimalYears(validated.decimalYears)
    setResult({ mode, input: validated, ...next })
    setStatus(`${plural(next.years, 'year')}, ${plural(next.months, 'month')}.`)
  }

  let figure = ''
  let copyText = ''
  let metrics = []
  if (result?.mode === 'toDecimal') {
    const { years, months, days } = result.input
    const label = [plural(years, 'year'), plural(months, 'month'), days ? plural(days, 'day') : null]
      .filter(Boolean)
      .join(', ')
    figure = `${result.decimalYears.toFixed(2)} years`
    metrics = [
      { label: 'You Entered', value: label },
      { label: 'Total Months', value: `${result.totalMonths}` },
    ]
    copyText = `${label} = ${result.decimalYears.toFixed(2)} years (${result.totalMonths} months). Calculated with CalcRoom.`
  } else if (result) {
    figure = `${plural(result.years, 'year')}, ${plural(result.months, 'month')}`
    metrics = [
      { label: 'You Entered', value: `${result.input.decimalYears} years` },
      { label: 'Total Months', value: `${result.totalMonths}` },
    ]
    copyText = `${result.input.decimalYears} years = ${figure} (${result.totalMonths} months). Calculated with CalcRoom.`
  }

  return (
    <ToolShell tool={tool} icon={<IconDecimal />} active={active}>
      <p className="sr-only" role="status">
        {status}
      </p>
      <form className="tool-form" onSubmit={onSubmit} noValidate>
        <Segmented
          legend="Convert"
          value={mode}
          options={[
            { value: 'toDecimal', label: 'To Decimal' },
            { value: 'fromDecimal', label: 'From Decimal' },
          ]}
          onChange={(value) => {
            setMode(value)
            setErrors({})
            setResult(null)
          }}
        />

        {mode === 'toDecimal' ? (
          <div className="field-grid-3">
            <Field
              id="decimal-years"
              label="Years"
              type="number"
              inputMode="numeric"
              min="0"
              max="80"
              placeholder="e.g. 3"
              value={values.years}
              error={errors.years}
              onChange={update('years')}
            />
            <Field
              id="decimal-months"
              label="Months"
              type="number"
              inputMode="numeric"
              min="0"
              max="11"
              placeholder="e.g. 6"
              value={values.months}
              error={errors.months}
              onChange={update('months')}
            />
            <Field
              id="decimal-days"
              label="Days"
              type="number"
              inputMode="numeric"
              min="0"
              max="30"
              placeholder="0"
              value={values.days}
              error={errors.days}
              onChange={update('days')}
            />
          </div>
        ) : (
          <Field
            id="decimal-value"
            label="Years as a Decimal"
            type="text"
            inputMode="decimal"
            placeholder="e.g. 4.75"
            value={values.decimal}
            error={errors.decimal}
            onChange={update('decimal')}
          />
        )}
        <p className="field-hint">
          Months count as twelfths of a year, so 6 months is 0.5 years. Results are rounded to 2 decimals.
        </p>

        <FormActions onReset={reset} submitLabel="Convert" />
      </form>

      {result ? (
        <InlineResult figure={figure} copyText={copyText} metrics={metrics} />
      ) : (
        <p className="empty-state">
          Turn years and months into decimal years for a CV or job form, or turn a decimal back into years
          and months.
        </p>
      )}
    </ToolShell>
  )
}
