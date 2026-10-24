import { useState } from 'react'
import { calculateAnniversary, validateAnniversaryInputs } from '../lib/anniversary.js'
import { toISODate, todayDate } from '../lib/experience.js'
import { formatDurationLower, formatLongDate } from '../lib/format.js'
import { getTool, TOOL_IDS } from '../content/tools.js'
import { IconAnniversary, IconArrow, IconInfo, IconRefresh } from './Icons.jsx'
import { CopyButton } from './CopyButton.jsx'
import { ToolShell } from './ToolShell.jsx'

export function AnniversaryCalculator({ active = true }) {
  const tool = getTool(TOOL_IDS.anniversary)
  const [joining, setJoining] = useState('')
  const [useToday, setUseToday] = useState(true)
  const [asOf, setAsOf] = useState('')
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState(null)
  const [status, setStatus] = useState('')

  function reset() {
    setJoining('')
    setUseToday(true)
    setAsOf('')
    setErrors({})
    setResult(null)
    setStatus('Anniversary calculator cleared.')
  }

  function onSubmit(event) {
    event.preventDefault()
    const validated = validateAnniversaryInputs({
      joiningIso: joining,
      asOfIso: asOf,
      useToday,
    })
    setErrors(validated.errors)
    if (Object.keys(validated.errors).length) {
      setResult(null)
      setStatus('Please fix the highlighted fields before calculating.')
      return
    }

    const next = calculateAnniversary({
      joiningDate: validated.joining,
      asOfDate: validated.asOf,
    })
    if (!next.ok) {
      setErrors({ joining: next.error })
      setResult(null)
      return
    }
    setResult(next)
    setStatus(`Service completed: ${formatDurationLower(next.service)}.`)
  }

  const copyTextValue = result
    ? [
        `Service: ${formatDurationLower(result.service)}`,
        `Next anniversary: ${formatLongDate(result.nextAnniversary)}`,
        `Days remaining: ${result.daysRemaining}`,
        result.message,
        'Calculated in the browser with ExpCalc. Dates were not stored.',
      ].join('\n')
    : ''

  return (
    <ToolShell tool={tool} icon={<IconAnniversary />} active={active}>
      <p className="sr-only" role="status">
        {status}
      </p>
      <form className="tool-form" onSubmit={onSubmit} noValidate>
        <div className="field">
          <label htmlFor="anniv-joining">Joining Date</label>
          <input
            id="anniv-joining"
            type="date"
            min="1950-01-01"
            max={toISODate(todayDate())}
            value={joining}
            aria-invalid={errors.joining ? true : undefined}
            aria-describedby={errors.joining ? 'anniv-joining-error' : undefined}
            onChange={(event) => {
              setJoining(event.target.value)
              setErrors({})
              setResult(null)
            }}
          />
          {errors.joining ? (
            <p className="field-error" id="anniv-joining-error" role="alert">
              {errors.joining}
            </p>
          ) : null}
        </div>

        <fieldset className="segmented-field">
          <legend>Calculate As Of</legend>
          <div className="segmented" role="group" aria-label="Calculation date mode">
            <button
              type="button"
              className={useToday ? 'segment is-active' : 'segment'}
              aria-pressed={useToday}
              onClick={() => {
                setUseToday(true)
                setErrors({})
                setResult(null)
              }}
            >
              Today
            </button>
            <button
              type="button"
              className={!useToday ? 'segment is-active' : 'segment'}
              aria-pressed={!useToday}
              onClick={() => {
                setUseToday(false)
                setErrors({})
                setResult(null)
              }}
            >
              Custom Date
            </button>
          </div>
          {!useToday ? (
            <div className="field" style={{ marginTop: 12 }}>
              <label htmlFor="anniv-asof">Custom calculation date</label>
              <input
                id="anniv-asof"
                type="date"
                min="1950-01-01"
                value={asOf}
                aria-invalid={errors.asOf ? true : undefined}
                aria-describedby={errors.asOf ? 'anniv-asof-error' : undefined}
                onChange={(event) => {
                  setAsOf(event.target.value)
                  setErrors({})
                  setResult(null)
                }}
              />
              {errors.asOf ? (
                <p className="field-error" id="anniv-asof-error" role="alert">
                  {errors.asOf}
                </p>
              ) : null}
            </div>
          ) : null}
        </fieldset>

        <div className="calc-actions tool-actions">
          <button type="button" className="btn btn-ghost" onClick={reset}>
            <IconRefresh />
            Reset
          </button>
          <button type="submit" className="btn btn-primary btn-gradient">
            Calculate Anniversary
            <IconArrow size={16} />
          </button>
        </div>
      </form>

      {result ? (
        <div className="inline-result" aria-live="polite">
          <div className="inline-result-head">
            <p className="result-figure result-figure-sm">{formatDurationLower(result.service)}</p>
            <CopyButton text={copyTextValue} />
          </div>
          <ul className="metric-grid">
            <li>
              <span className="metric-label">Next Anniversary</span>
              <span className="metric-value">{formatLongDate(result.nextAnniversary)}</span>
            </li>
            <li>
              <span className="metric-label">Days Remaining</span>
              <span className="metric-value">{result.daysRemaining} days</span>
            </li>
          </ul>
          <p className="result-note">
            <IconInfo />
            <span>{result.message}</span>
          </p>
        </div>
      ) : (
        <p className="empty-state">Enter a joining date and calculate to see service time and the next anniversary.</p>
      )}
    </ToolShell>
  )
}
