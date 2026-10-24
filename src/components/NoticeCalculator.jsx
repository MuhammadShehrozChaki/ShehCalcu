import { useState } from 'react'
import { toISODate, todayDate } from '../lib/experience.js'
import { formatLongDate } from '../lib/format.js'
import { calculateNoticePeriod, validateNoticeInputs } from '../lib/notice.js'
import { getTool, TOOL_IDS } from '../content/tools.js'
import { IconArrow, IconInfo, IconNotice, IconRefresh } from './Icons.jsx'
import { CopyButton } from './CopyButton.jsx'
import { ToolShell } from './ToolShell.jsx'

export function NoticeCalculator({ active = true }) {
  const tool = getTool(TOOL_IDS.notice)
  const [resignation, setResignation] = useState('')
  const [amount, setAmount] = useState('30')
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState(null)
  const [status, setStatus] = useState('')
  const unit = 'days'
  const mode = 'calendar'

  function reset() {
    setResignation('')
    setAmount('30')
    setErrors({})
    setResult(null)
    setStatus('Notice period calculator cleared.')
  }

  function onSubmit(event) {
    event.preventDefault()
    const validated = validateNoticeInputs({
      resignationIso: resignation,
      amountValue: amount,
      unit,
      mode,
    })
    setErrors(validated.errors)
    if (Object.keys(validated.errors).length) {
      setResult(null)
      setStatus('Please fix the highlighted fields before calculating.')
      return
    }
    const next = calculateNoticePeriod({
      resignationDate: validated.resignation,
      amount: validated.amount,
      unit,
      mode,
    })
    setResult(next)
    setStatus(`Estimated last working day: ${formatLongDate(next.lastWorkingDay)}.`)
  }

  const copyTextValue = result
    ? [
        `Resignation date: ${formatLongDate(result.resignationDate)}`,
        `Notice period: ${result.amount} calendar days`,
        `Estimated last working day: ${formatLongDate(result.lastWorkingDay)}`,
        `Calendar span: ${result.totalCalendarDays} days`,
        result.convention,
        'Public holidays and employer policy can change the actual last day. Not legal advice. Calculated in the browser with ExpCalc.',
      ].join('\n')
    : ''

  return (
    <ToolShell tool={tool} icon={<IconNotice />} active={active}>
      <p className="sr-only" role="status">
        {status}
      </p>
      <form className="tool-form" onSubmit={onSubmit} noValidate>
        <div className="field">
          <label htmlFor="notice-resignation">Resignation Date</label>
          <input
            id="notice-resignation"
            type="date"
            min="1950-01-01"
            value={resignation}
            aria-invalid={errors.resignation ? true : undefined}
            aria-describedby={errors.resignation ? 'notice-resignation-error' : undefined}
            onChange={(event) => {
              setResignation(event.target.value)
              setErrors({})
              setResult(null)
            }}
          />
          {errors.resignation ? (
            <p className="field-error" id="notice-resignation-error" role="alert">
              {errors.resignation}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="notice-amount">Notice Period (Days)</label>
          <input
            id="notice-amount"
            type="number"
            min="1"
            step="1"
            value={amount}
            aria-invalid={errors.amount ? true : undefined}
            aria-describedby={errors.amount ? 'notice-amount-error' : undefined}
            onChange={(event) => {
              setAmount(event.target.value)
              setErrors({})
              setResult(null)
            }}
          />
          {errors.amount ? (
            <p className="field-error" id="notice-amount-error" role="alert">
              {errors.amount}
            </p>
          ) : null}
        </div>

        <p className="field-hint">Notice length is counted in calendar days from the resignation date.</p>

        <div className="calc-actions tool-actions">
          <button type="button" className="btn btn-ghost" onClick={reset}>
            <IconRefresh />
            Reset
          </button>
          <button type="submit" className="btn btn-primary btn-gradient">
            Calculate Last Day
            <IconArrow size={16} />
          </button>
        </div>
      </form>

      {result ? (
        <div className="inline-result" aria-live="polite">
          <div className="inline-result-head">
            <p className="result-figure result-figure-sm">{formatLongDate(result.lastWorkingDay)}</p>
            <CopyButton text={copyTextValue} />
          </div>
          <ul className="metric-grid">
            <li>
              <span className="metric-label">Notice Starts</span>
              <span className="metric-value">{formatLongDate(result.noticeStartDate)}</span>
            </li>
            <li>
              <span className="metric-label">Duration</span>
              <span className="metric-value">{result.amount} calendar days</span>
            </li>
          </ul>
          <p className="result-note">
            <IconInfo />
            <span>
              {result.convention} Public holidays, contractual terms, and employer policies can change
              the actual last working day. This estimate is not legal or employment-law advice.
            </span>
          </p>
        </div>
      ) : (
        <p className="empty-state">
          Enter a resignation date and notice length to estimate the last working day. Today is{' '}
          {formatLongDate(todayDate())} ({toISODate(todayDate())}).
        </p>
      )}
    </ToolShell>
  )
}
