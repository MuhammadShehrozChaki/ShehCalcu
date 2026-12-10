import { useState } from 'react'
import { formatLongDate } from '../lib/format.js'
import { WEEKENDS, countWorkingDays, validateWorkingDaysInputs } from '../lib/workingDays.js'
import { getTool, TOOL_IDS } from '../content/tools.js'
import { Field, FormActions, InlineResult } from './FormBits.jsx'
import { IconWorkdays } from './Icons.jsx'
import { ToolShell } from './ToolShell.jsx'

const EMPTY = { start: '', end: '', weekend: 'sat-sun', holidays: '' }

function plural(count, word) {
  return `${count.toLocaleString('en-US')} ${word}${count === 1 ? '' : 's'}`
}

export function WorkingDaysCalculator({ active = true }) {
  const tool = getTool(TOOL_IDS.workdays)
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
    setStatus('Working days calculator cleared.')
  }

  function onSubmit(event) {
    event.preventDefault()
    const validated = validateWorkingDaysInputs({
      startIso: values.start,
      endIso: values.end,
      holidaysValue: values.holidays,
    })
    setErrors(validated.errors)
    if (Object.keys(validated.errors).length) {
      setResult(null)
      setStatus('Please fix the highlighted fields before calculating.')
      return
    }
    const next = countWorkingDays({
      startDate: validated.start,
      endDate: validated.end,
      weekendKey: values.weekend,
      holidays: validated.holidays,
    })
    setResult(next)
    setStatus(`${plural(next.workingDays, 'working day')}.`)
  }

  const copyText = result
    ? [
        `${formatLongDate(result.startDate)} to ${formatLongDate(result.endDate)} (both included)`,
        `Working days: ${result.workingDays}`,
        `Weekend days (${WEEKENDS[values.weekend].label}): ${result.weekendDays}`,
        result.holidays ? `Holidays subtracted: ${result.holidays}` : null,
        `Total days: ${result.totalDays}`,
        'Calculated in the browser with CalcRoom.',
      ]
        .filter(Boolean)
        .join('\n')
    : ''

  return (
    <ToolShell tool={tool} icon={<IconWorkdays />} active={active}>
      <p className="sr-only" role="status">
        {status}
      </p>
      <form className="tool-form" onSubmit={onSubmit} noValidate>
        <div className="field-grid-2">
          <Field
            id="workdays-start"
            label="Start Date"
            type="date"
            min="1900-01-01"
            value={values.start}
            error={errors.start}
            onChange={update('start')}
          />
          <Field
            id="workdays-end"
            label="End Date"
            type="date"
            min={values.start || '1900-01-01'}
            value={values.end}
            error={errors.end}
            onChange={update('end')}
          />
        </div>

        <div className="field-grid-2">
          <Field id="workdays-weekend" label="Weekend">
            {(props) => (
              <select {...props} value={values.weekend} onChange={update('weekend')}>
                {Object.entries(WEEKENDS).map(([key, item]) => (
                  <option key={key} value={key}>
                    {item.label}
                  </option>
                ))}
              </select>
            )}
          </Field>
          <Field
            id="workdays-holidays"
            label="Holidays to Subtract (optional)"
            type="number"
            inputMode="numeric"
            min="0"
            placeholder="e.g. 2"
            value={values.holidays}
            error={errors.holidays}
            onChange={update('holidays')}
          />
        </div>
        <p className="field-hint">
          Both dates are counted. Only subtract holidays that fall on working days.
        </p>

        <FormActions onReset={reset} submitLabel="Count Working Days" />
      </form>

      {result ? (
        <InlineResult
          figure={plural(result.workingDays, 'working day')}
          copyText={copyText}
          metrics={[
            { label: 'Total Days', value: plural(result.totalDays, 'day') },
            { label: 'Weekend Days', value: plural(result.weekendDays, 'day') },
            { label: 'Holidays', value: plural(result.holidays, 'day') },
            {
              label: 'Calendar Weeks',
              value: `${plural(result.weeks, 'week')}${result.extraDays ? `, ${plural(result.extraDays, 'day')}` : ''}`,
            },
          ]}
        />
      ) : (
        <p className="empty-state">Pick a start and end date to count working days between them.</p>
      )}
    </ToolShell>
  )
}
