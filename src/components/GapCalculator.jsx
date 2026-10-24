import { useState } from 'react'
import {
  calculateCareerGaps,
  hasTransitionErrors,
  validateTransitions,
} from '../lib/careerGap.js'
import { parseISODate } from '../lib/experience.js'
import { formatDuration, formatDurationLower, formatLongDate } from '../lib/format.js'
import { getTool, TOOL_IDS } from '../content/tools.js'
import { IconArrow, IconGap, IconInfo, IconPlus, IconRefresh, IconTrash } from './Icons.jsx'
import { CopyButton } from './CopyButton.jsx'
import { ToolShell } from './ToolShell.jsx'

let transitionCounter = 0

function createTransition() {
  transitionCounter += 1
  const id =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `gap-${transitionCounter}`
  return { id, previousEnd: '', nextStart: '' }
}

export function GapCalculator({ active = true }) {
  const tool = getTool(TOOL_IDS.gap)
  const [transitions, setTransitions] = useState(() => [createTransition()])
  const [errors, setErrors] = useState([])
  const [result, setResult] = useState(null)
  const [status, setStatus] = useState('')

  function updateTransition(id, patch) {
    setTransitions((current) => current.map((item) => (item.id === id ? { ...item, ...patch } : item)))
    setErrors([])
    setResult(null)
    setStatus('')
  }

  function addTransition() {
    setTransitions((current) => [...current, createTransition()])
    setErrors([])
    setResult(null)
    setStatus('Transition added.')
  }

  function removeTransition(id) {
    setTransitions((current) => {
      if (current.length === 1) return current
      return current.filter((item) => item.id !== id)
    })
    setErrors([])
    setResult(null)
    setStatus('Transition removed.')
  }

  function reset() {
    setTransitions([createTransition()])
    setErrors([])
    setResult(null)
    setStatus('Career gap calculator cleared.')
  }

  function onSubmit(event) {
    event.preventDefault()
    const nextErrors = validateTransitions(transitions)
    setErrors(nextErrors)
    if (hasTransitionErrors(nextErrors)) {
      setResult(null)
      setStatus('Please fix the highlighted fields before calculating.')
      return
    }

    const parsed = transitions.map((item) => ({
      previousEnd: parseISODate(item.previousEnd),
      nextStart: parseISODate(item.nextStart),
    }))
    const next = calculateCareerGaps(parsed)
    setResult(next)
    setStatus(
      next.hasGaps
        ? `Total career gap: ${formatDurationLower(next.totalGap)}.`
        : 'No career gaps were found for the dates entered.',
    )
  }

  const copyTextValue = result
    ? [
        ...result.gaps.map((gap, index) => {
          const range = `${formatLongDate(gap.previousEnd)} → ${formatLongDate(gap.nextStart)}`
          if (gap.type === 'gap') return `${index + 1}. Gap ${formatDuration(gap)} (${range})`
          if (gap.type === 'none') return `${index + 1}. No gap (${range})`
          return `${index + 1}. Overlap (${range})`
        }),
        '',
        `Sum of gaps: ${formatDuration(result.totalGap)} (${result.totalGapDays} days)`,
        'Sum of gaps is not the same as calendar span when jobs overlap or history is incomplete.',
        'Calculated in the browser with ExpCalc. Dates were not stored.',
      ].join('\n')
    : ''

  return (
    <ToolShell tool={tool} icon={<IconGap />} active={active}>
      <p className="sr-only" role="status">
        {status}
      </p>
      <form className="tool-form" onSubmit={onSubmit} noValidate>
        <div className="company-list">
          {transitions.map((item, index) => {
            const itemErrors = errors[index] || {}
            return (
              <fieldset className="company-card gap-card" key={item.id} aria-label={`Transition ${index + 1}`}>
                <div className="company-index" aria-hidden="true">
                  {index + 1}
                </div>
                <div className="company-fields gap-fields">
                  <div className="field">
                    <label htmlFor={`${item.id}-prev`}>Previous Job End Date</label>
                    <input
                      id={`${item.id}-prev`}
                      type="date"
                      min="1950-01-01"
                      value={item.previousEnd}
                      aria-invalid={itemErrors.previousEnd ? true : undefined}
                      onChange={(event) => updateTransition(item.id, { previousEnd: event.target.value })}
                    />
                    {itemErrors.previousEnd ? (
                      <p className="field-error" role="alert">
                        {itemErrors.previousEnd}
                      </p>
                    ) : null}
                  </div>
                  <div className="field">
                    <label htmlFor={`${item.id}-next`}>Next Job Start Date</label>
                    <input
                      id={`${item.id}-next`}
                      type="date"
                      min="1950-01-01"
                      value={item.nextStart}
                      aria-invalid={itemErrors.nextStart ? true : undefined}
                      onChange={(event) => updateTransition(item.id, { nextStart: event.target.value })}
                    />
                    {itemErrors.nextStart ? (
                      <p className="field-error" role="alert">
                        {itemErrors.nextStart}
                      </p>
                    ) : null}
                  </div>
                </div>
                <button
                  type="button"
                  className="icon-button remove-company"
                  onClick={() => removeTransition(item.id)}
                  disabled={transitions.length === 1}
                  aria-label={
                    transitions.length === 1
                      ? 'Cannot remove the only transition'
                      : `Remove transition ${index + 1}`
                  }
                >
                  <IconTrash />
                </button>
              </fieldset>
            )
          })}
        </div>

        <div className="calc-actions tool-actions">
          <button type="button" className="btn btn-secondary btn-add" onClick={addTransition}>
            <IconPlus />
            Add Transition
          </button>
          <button type="button" className="btn btn-ghost" onClick={reset}>
            <IconRefresh />
            Reset
          </button>
          <button type="submit" className="btn btn-primary btn-gradient">
            Calculate Gaps
            <IconArrow size={16} />
          </button>
        </div>
      </form>

      {result ? (
        <div className="inline-result" aria-live="polite">
          <div className="inline-result-head">
            <p className="result-figure result-figure-sm">{formatDurationLower(result.totalGap)}</p>
            <CopyButton text={copyTextValue} />
          </div>
          <ul className="gap-list">
            {result.gaps.map((gap) => (
              <li key={`${gap.index}-${gap.type}`}>
                <strong>
                  {formatLongDate(gap.previousEnd)} → {formatLongDate(gap.nextStart)}
                </strong>
                <span>
                  {gap.type === 'gap'
                    ? formatDuration(gap)
                    : gap.type === 'none'
                      ? 'No gap'
                      : 'Overlap — no gap reported'}
                </span>
              </li>
            ))}
          </ul>
          <p className="result-note">
            <IconInfo />
            <span>
              Total above is the sum of individual gaps ({result.totalGapDays.toLocaleString('en-US')}{' '}
              days). It is not the same as a single calendar span when jobs overlap or history is
              incomplete.
            </span>
          </p>
        </div>
      ) : (
        <p className="empty-state">
          Add one or more job transitions to measure career gaps between consecutive roles.
        </p>
      )}
    </ToolShell>
  )
}
