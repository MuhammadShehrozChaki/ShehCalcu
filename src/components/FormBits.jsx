import { CopyButton } from './CopyButton.jsx'
import { IconInfo, IconRefresh } from './Icons.jsx'

/** Labelled input with its error message wired to aria-describedby. */
export function Field({ id, label, error, hint, children, ...inputProps }) {
  const errorId = `${id}-error`
  const hintId = `${id}-hint`
  const describedBy = [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(' ') || undefined
  const control = children ? (
    children({ id, 'aria-invalid': error ? true : undefined, 'aria-describedby': describedBy })
  ) : (
    <input
      id={id}
      aria-invalid={error ? true : undefined}
      aria-describedby={describedBy}
      {...inputProps}
    />
  )

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {control}
      {hint ? (
        <p className="field-hint field-hint-tight" id={hintId}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p className="field-error" id={errorId} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}

/** Toggle with two or three options, in the same style as the existing calculators. */
export function Segmented({ legend, options, value, onChange }) {
  return (
    <fieldset className="segmented-field">
      <legend>{legend}</legend>
      <div
        className="segmented"
        role="group"
        aria-label={legend}
        style={{ '--segments': options.length }}
      >
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            className={value === option.value ? 'segment is-active' : 'segment'}
            aria-pressed={value === option.value}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

export function FormActions({ onReset, submitLabel }) {
  return (
    <div className="calc-actions tool-actions">
      <button type="button" className="btn btn-ghost" onClick={onReset}>
        <IconRefresh />
        Reset
      </button>
      <button type="submit" className="btn btn-primary btn-gradient">
        {submitLabel}
      </button>
    </div>
  )
}

export function InlineResult({ figure, copyText, metrics, note }) {
  return (
    <div className="inline-result" aria-live="polite">
      <div className="inline-result-head">
        <p className="result-figure result-figure-sm">{figure}</p>
        <CopyButton text={copyText} />
      </div>
      {metrics?.length ? (
        <ul className="metric-grid">
          {metrics.map((metric) => (
            <li key={metric.label}>
              <span className="metric-label">{metric.label}</span>
              <span className="metric-value">{metric.value}</span>
            </li>
          ))}
        </ul>
      ) : null}
      {note ? (
        <p className="result-note">
          <IconInfo />
          <span>{note}</span>
        </p>
      ) : null}
    </div>
  )
}
