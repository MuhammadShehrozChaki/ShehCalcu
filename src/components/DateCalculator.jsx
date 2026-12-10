import { useState } from 'react'
import {
  WEEKDAYS,
  dateDifference,
  shiftDate,
  validateDifferenceInputs,
  validateShiftInputs,
} from '../lib/dateCalc.js'
import { formatDurationLower, formatLongDate } from '../lib/format.js'
import { getTool, TOOL_IDS } from '../content/tools.js'
import { Field, FormActions, InlineResult, Segmented } from './FormBits.jsx'
import { IconDateCalc } from './Icons.jsx'
import { ToolShell } from './ToolShell.jsx'

const EMPTY = { start: '', end: '', date: '', years: '', months: '', weeks: '', days: '' }

function plural(count, word) {
  return `${count.toLocaleString('en-US')} ${word}${count === 1 ? '' : 's'}`
}

export function DateCalculator({ active = true }) {
  const tool = getTool(TOOL_IDS.date)
  const [mode, setMode] = useState('difference')
  const [sign, setSign] = useState(1)
  const [includeEnd, setIncludeEnd] = useState(false)
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState(null)
  const [status, setStatus] = useState('')

  function clearResult() {
    setErrors({})
    setResult(null)
  }

  function update(key) {
    return (event) => {
      setValues((current) => ({ ...current, [key]: event.target.value }))
      clearResult()
    }
  }

  function reset() {
    setValues(EMPTY)
    setIncludeEnd(false)
    clearResult()
    setStatus('Date calculator cleared.')
  }

  function onSubmit(event) {
    event.preventDefault()
    if (mode === 'difference') {
      const validated = validateDifferenceInputs({ startIso: values.start, endIso: values.end })
      setErrors(validated.errors)
      if (Object.keys(validated.errors).length) {
        setResult(null)
        setStatus('Please fix the highlighted fields before calculating.')
        return
      }
      const next = dateDifference(validated.start, validated.end, includeEnd)
      setResult({ mode, ...next })
      setStatus(`${plural(next.totalDays, 'day')}.`)
      return
    }

    const validated = validateShiftInputs({
      dateIso: values.date,
      yearsValue: values.years,
      monthsValue: values.months,
      weeksValue: values.weeks,
      daysValue: values.days,
      sign,
    })
    setErrors(validated.errors)
    if (Object.keys(validated.errors).length) {
      setResult(null)
      setStatus('Please fix the highlighted fields before calculating.')
      return
    }
    const next = shiftDate(validated.date, validated.parts, sign)
    setResult({ mode, from: validated.date, parts: validated.parts, sign, ...next })
    setStatus(`${next.weekday}, ${formatLongDate(next.result)}.`)
  }

  let figure = ''
  let metrics = []
  let note = null
  let copyText = ''
  if (result?.mode === 'difference') {
    figure = plural(result.totalDays, 'day')
    const span = formatDurationLower(result)
    metrics = [
      { label: 'In Years, Months, Days', value: span },
      { label: 'In Weeks', value: `${plural(result.weeks, 'week')}${result.weekDays ? `, ${plural(result.weekDays, 'day')}` : ''}` },
      { label: 'From', value: `${WEEKDAYS[result.start.getDay()]}, ${formatLongDate(result.start)}` },
      { label: 'To', value: `${WEEKDAYS[result.end.getDay()]}, ${formatLongDate(result.end)}` },
    ]
    note = [
      result.includeEnd ? 'The end date is counted.' : 'The end date is not counted.',
      result.swapped ? 'The end date was before the start, so the two were swapped.' : null,
    ]
      .filter(Boolean)
      .join(' ')
    copyText = `${formatLongDate(result.start)} to ${formatLongDate(result.end)}: ${figure} (${span}). ${note} Calculated with CalcRoom.`
  } else if (result) {
    const { years, months, weeks, days } = result.parts
    const amount = [
      years ? plural(years, 'year') : null,
      months ? plural(months, 'month') : null,
      weeks ? plural(weeks, 'week') : null,
      days ? plural(days, 'day') : null,
    ]
      .filter(Boolean)
      .join(', ')
    const verb = result.sign > 0 ? 'plus' : 'minus'
    figure = formatLongDate(result.result)
    metrics = [
      { label: 'Day of the Week', value: result.weekday },
      { label: 'Calculation', value: `${formatLongDate(result.from)} ${verb} ${amount}` },
    ]
    note = months || years ? 'Adding months keeps the same day, or the last day of a shorter month (31 Jan + 1 month = 28 Feb).' : null
    copyText = `${formatLongDate(result.from)} ${verb} ${amount} = ${result.weekday}, ${figure}. Calculated with CalcRoom.`
  }

  return (
    <ToolShell tool={tool} icon={<IconDateCalc />} active={active}>
      <p className="sr-only" role="status">
        {status}
      </p>
      <form className="tool-form" onSubmit={onSubmit} noValidate>
        <Segmented
          legend="Calculate"
          value={mode}
          options={[
            { value: 'difference', label: 'Days Between' },
            { value: 'shift', label: 'Add or Subtract' },
          ]}
          onChange={(value) => {
            setMode(value)
            clearResult()
          }}
        />

        {mode === 'difference' ? (
          <>
            <div className="field-grid-2">
              <Field
                id="date-start"
                label="Start Date"
                type="date"
                min="1900-01-01"
                max="9999-12-31"
                value={values.start}
                error={errors.start}
                onChange={update('start')}
              />
              <Field
                id="date-end"
                label="End Date"
                type="date"
                min="1900-01-01"
                max="9999-12-31"
                value={values.end}
                error={errors.end}
                onChange={update('end')}
              />
            </div>
            <label className="check-row" htmlFor="date-include-end">
              <input
                id="date-include-end"
                type="checkbox"
                checked={includeEnd}
                onChange={(event) => {
                  setIncludeEnd(event.target.checked)
                  clearResult()
                }}
              />
              <span>Count the end date too (adds 1 day)</span>
            </label>
          </>
        ) : (
          <>
            <Field
              id="date-from"
              label="Start Date"
              type="date"
              min="1900-01-01"
              max="9999-12-31"
              value={values.date}
              error={errors.date}
              onChange={update('date')}
            />
            <Segmented
              legend="Direction"
              value={sign > 0 ? 'add' : 'subtract'}
              options={[
                { value: 'add', label: 'Add' },
                { value: 'subtract', label: 'Subtract' },
              ]}
              onChange={(value) => {
                setSign(value === 'add' ? 1 : -1)
                clearResult()
              }}
            />
            <div className="field-grid-4">
              {[
                ['years', 'Years'],
                ['months', 'Months'],
                ['weeks', 'Weeks'],
                ['days', 'Days'],
              ].map(([key, label]) => (
                <Field
                  key={key}
                  id={`date-${key}`}
                  label={label}
                  type="number"
                  inputMode="numeric"
                  min="0"
                  placeholder="0"
                  value={values[key]}
                  error={errors[key]}
                  onChange={update(key)}
                />
              ))}
            </div>
          </>
        )}

        <FormActions onReset={reset} submitLabel={mode === 'difference' ? 'Count Days' : 'Find Date'} />
      </form>

      {result ? (
        <InlineResult figure={figure} copyText={copyText} metrics={metrics} note={note} />
      ) : (
        <p className="empty-state">
          Count the days between two dates, or add and subtract days, weeks, months and years from a date.
        </p>
      )}
    </ToolShell>
  )
}
