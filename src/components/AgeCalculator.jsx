import { useState } from 'react'
import { calculateAge, validateAgeInputs } from '../lib/age.js'
import { toISODate, todayDate } from '../lib/experience.js'
import { formatDurationLower, formatLongDate } from '../lib/format.js'
import { getTool, TOOL_IDS } from '../content/tools.js'
import { Field, FormActions, InlineResult, Segmented } from './FormBits.jsx'
import { IconAge } from './Icons.jsx'
import { ToolShell } from './ToolShell.jsx'

const EMPTY = { birth: '', asOf: '', min: '', max: '' }

/** "1 month, 3 days" without the zero parts, for short gaps like "over by 1 day". */
function shortDuration(parts) {
  const text = formatDurationLower(parts)
    .split(', ')
    .filter((part) => !part.startsWith('0 '))
    .join(', ')
  return text || '0 days'
}

function limitMessage(limit) {
  if (!limit) return null
  const range =
    limit.minAge != null && limit.maxAge != null
      ? `${limit.minAge} to ${limit.maxAge} years`
      : limit.minAge != null
        ? `at least ${limit.minAge} years`
        : `at most ${limit.maxAge} years`
  if (limit.tooYoung) {
    return `Not eligible for ${range}: you are ${shortDuration(limit.shortBy)} short. You turn ${limit.minAge} on ${formatLongDate(limit.reachesMinOn)}.`
  }
  if (limit.tooOld) {
    return `Not eligible for ${range}: you are over the upper limit by ${shortDuration(limit.overBy)}.`
  }
  const until = limit.maxAge != null ? ` You stay within the upper limit until ${formatLongDate(limit.passesMaxOn)}.` : ''
  return `Eligible for ${range} on this date.${until}`
}

export function AgeCalculator({ active = true }) {
  const tool = getTool(TOOL_IDS.age)
  const [values, setValues] = useState(EMPTY)
  const [useToday, setUseToday] = useState(true)
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState(null)
  const [status, setStatus] = useState('')
  const todayIso = toISODate(todayDate())

  function update(key) {
    return (event) => {
      setValues((current) => ({ ...current, [key]: event.target.value }))
      setErrors({})
      setResult(null)
    }
  }

  function reset() {
    setValues(EMPTY)
    setUseToday(true)
    setErrors({})
    setResult(null)
    setStatus('Age calculator cleared.')
  }

  function onSubmit(event) {
    event.preventDefault()
    const validated = validateAgeInputs({
      birthIso: values.birth,
      asOfIso: useToday ? todayIso : values.asOf,
      minValue: values.min,
      maxValue: values.max,
    })
    setErrors(validated.errors)
    if (Object.keys(validated.errors).length) {
      setResult(null)
      setStatus('Please fix the highlighted fields before calculating.')
      return
    }
    const next = calculateAge({
      birthDate: validated.birth,
      asOfDate: validated.asOf,
      minAge: validated.minAge,
      maxAge: validated.maxAge,
    })
    setResult(next)
    setStatus(`Age: ${formatDurationLower(next.age)}.`)
  }

  const message = result ? limitMessage(result.limit) : null
  const copyText = result
    ? [
        `Date of birth: ${formatLongDate(result.birthDate)}`,
        `Age on ${formatLongDate(result.asOfDate)}: ${formatDurationLower(result.age)}`,
        message,
        'Calculated in the browser with CalcRoom.',
      ]
        .filter(Boolean)
        .join('\n')
    : ''

  return (
    <ToolShell tool={tool} icon={<IconAge />} active={active}>
      <p className="sr-only" role="status">
        {status}
      </p>
      <form className="tool-form" onSubmit={onSubmit} noValidate>
        <Field
          id="age-birth"
          label="Date of Birth"
          type="date"
          min="1900-01-01"
          max={todayIso}
          value={values.birth}
          error={errors.birth}
          onChange={update('birth')}
        />

        <Segmented
          legend="Age On"
          value={useToday ? 'today' : 'custom'}
          options={[
            { value: 'today', label: 'Today' },
            { value: 'custom', label: 'Another Date' },
          ]}
          onChange={(value) => {
            setUseToday(value === 'today')
            setErrors({})
            setResult(null)
          }}
        />
        {!useToday ? (
          <Field
            id="age-asof"
            label="Date to calculate age on"
            hint="For a job advert, use the closing date for applications."
            type="date"
            min="1900-01-01"
            value={values.asOf}
            error={errors.asOf}
            onChange={update('asOf')}
          />
        ) : null}

        <div className="field-grid-2">
          <Field
            id="age-min"
            label="Minimum Age (optional)"
            type="number"
            inputMode="numeric"
            min="1"
            max="100"
            placeholder="e.g. 18"
            value={values.min}
            error={errors.min}
            onChange={update('min')}
          />
          <Field
            id="age-max"
            label="Maximum Age (optional)"
            type="number"
            inputMode="numeric"
            min="1"
            max="100"
            placeholder="e.g. 30"
            value={values.max}
            error={errors.max}
            onChange={update('max')}
          />
        </div>
        <p className="field-hint">
          A maximum of 30 means not older than exactly 30 years on that date. Check the advert for age
          relaxation rules.
        </p>

        <FormActions onReset={reset} submitLabel="Calculate Age" />
      </form>

      {result ? (
        <InlineResult
          figure={formatDurationLower(result.age)}
          copyText={copyText}
          metrics={[
            { label: 'Age On', value: formatLongDate(result.asOfDate) },
            { label: 'Total Days', value: `${result.age.totalDays.toLocaleString('en-US')} days` },
            {
              label: 'Next Birthday',
              value:
                result.daysToBirthday === 0
                  ? 'Today'
                  : `${formatLongDate(result.nextBirthday)} (in ${result.daysToBirthday} days)`,
            },
          ]}
          note={message}
        />
      ) : (
        <p className="empty-state">
          Enter a date of birth to see exact age. Add a minimum or maximum to check a job age limit.
        </p>
      )}
    </ToolShell>
  )
}
