import { useState } from 'react'
import {
  formatClock,
  formatHoursMinutes,
  shiftTime,
  timeBetween,
  validateBetweenInputs,
  validateShiftTimeInputs,
} from '../lib/timeCalc.js'
import { getTool, TOOL_IDS } from '../content/tools.js'
import { Field, FormActions, InlineResult, Segmented } from './FormBits.jsx'
import { IconClockCalc } from './Icons.jsx'
import { ToolShell } from './ToolShell.jsx'

const EMPTY = { start: '', end: '', break: '', hours: '', minutes: '' }

function dayLabel(offset) {
  if (offset === 0) return 'Same day'
  const count = Math.abs(offset)
  return `${count} ${count === 1 ? 'day' : 'days'} ${offset > 0 ? 'later' : 'earlier'}`
}

export function TimeCalculator({ active = true }) {
  const tool = getTool(TOOL_IDS.time)
  const [mode, setMode] = useState('between')
  const [sign, setSign] = useState(1)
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
    clearResult()
    setStatus('Time calculator cleared.')
  }

  function onSubmit(event) {
    event.preventDefault()
    if (mode === 'between') {
      const validated = validateBetweenInputs({
        startValue: values.start,
        endValue: values.end,
        breakValue: values.break,
      })
      setErrors(validated.errors)
      if (Object.keys(validated.errors).length) {
        setResult(null)
        setStatus('Please fix the highlighted fields before calculating.')
        return
      }
      const next = timeBetween(validated.start, validated.end, validated.breakMinutes)
      setResult({ mode, start: validated.start, end: validated.end, ...next })
      setStatus(`${formatHoursMinutes(next.totalMinutes)}.`)
      return
    }

    const validated = validateShiftTimeInputs({
      startValue: values.start,
      hoursValue: values.hours,
      minutesValue: values.minutes,
    })
    setErrors(validated.errors)
    if (Object.keys(validated.errors).length) {
      setResult(null)
      setStatus('Please fix the highlighted fields before calculating.')
      return
    }
    const next = shiftTime(validated.start, validated, sign)
    setResult({ mode, start: validated.start, hours: validated.hours, minutes: validated.minutes, sign, ...next })
    setStatus(`${formatClock(next.resultMinutes)}, ${dayLabel(next.dayOffset)}.`)
  }

  let figure = ''
  let metrics = []
  let note = null
  let copyText = ''
  if (result?.mode === 'between') {
    figure = formatHoursMinutes(result.totalMinutes)
    metrics = [
      { label: 'Decimal Hours', value: `${result.decimalHours} hours` },
      { label: 'From', value: formatClock(result.start) },
      { label: 'To', value: `${formatClock(result.end)}${result.overnight ? ' (next day)' : ''}` },
      { label: 'Break', value: `${result.breakMinutes} minutes` },
    ]
    note = result.overnight ? 'The end time is earlier than the start, so it is counted as the next day.' : null
    copyText = `${formatClock(result.start)} to ${formatClock(result.end)}${result.overnight ? ' (next day)' : ''}, ${result.breakMinutes} min break: ${figure} (${result.decimalHours} hours). Calculated with CalcRoom.`
  } else if (result) {
    const verb = result.sign > 0 ? 'plus' : 'minus'
    const amount = `${result.hours} h ${result.minutes} min`
    figure = formatClock(result.resultMinutes)
    metrics = [
      { label: 'Day', value: dayLabel(result.dayOffset) },
      { label: 'Calculation', value: `${formatClock(result.start)} ${verb} ${amount}` },
    ]
    copyText = `${formatClock(result.start)} ${verb} ${amount} = ${figure} (${dayLabel(result.dayOffset).toLowerCase()}). Calculated with CalcRoom.`
  }

  return (
    <ToolShell tool={tool} icon={<IconClockCalc />} active={active}>
      <p className="sr-only" role="status">
        {status}
      </p>
      <form className="tool-form" onSubmit={onSubmit} noValidate>
        <Segmented
          legend="Calculate"
          value={mode}
          options={[
            { value: 'between', label: 'Time Between' },
            { value: 'shift', label: 'Add or Subtract' },
          ]}
          onChange={(value) => {
            setMode(value)
            clearResult()
          }}
        />

        {mode === 'between' ? (
          <>
            <div className="field-grid-2">
              <Field
                id="time-start"
                label="Start Time"
                type="time"
                value={values.start}
                error={errors.start}
                onChange={update('start')}
              />
              <Field
                id="time-end"
                label="End Time"
                type="time"
                value={values.end}
                error={errors.end}
                onChange={update('end')}
              />
            </div>
            <Field
              id="time-break"
              label="Break in Minutes (optional)"
              type="number"
              inputMode="numeric"
              min="0"
              placeholder="e.g. 30"
              value={values.break}
              error={errors.break}
              onChange={update('break')}
            />
            <p className="field-hint">An end time earlier than the start counts as the next day, for night shifts.</p>
          </>
        ) : (
          <>
            <Field
              id="time-from"
              label="Start Time"
              type="time"
              value={values.start}
              error={errors.start}
              onChange={update('start')}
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
            <div className="field-grid-2">
              <Field
                id="time-hours"
                label="Hours"
                type="number"
                inputMode="numeric"
                min="0"
                placeholder="0"
                value={values.hours}
                error={errors.hours}
                onChange={update('hours')}
              />
              <Field
                id="time-minutes"
                label="Minutes"
                type="number"
                inputMode="numeric"
                min="0"
                max="59"
                placeholder="0"
                value={values.minutes}
                error={errors.minutes}
                onChange={update('minutes')}
              />
            </div>
          </>
        )}

        <FormActions onReset={reset} submitLabel={mode === 'between' ? 'Calculate Hours' : 'Find Time'} />
      </form>

      {result ? (
        <InlineResult figure={figure} copyText={copyText} metrics={metrics} note={note} />
      ) : (
        <p className="empty-state">
          Find the hours between two times, with a break taken off, or add and subtract hours from a time.
        </p>
      )}
    </ToolShell>
  )
}
