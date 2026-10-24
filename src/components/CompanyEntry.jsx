import { IconTrash } from './Icons.jsx'

export function CompanyEntry({
  company,
  index,
  canRemove,
  errors = {},
  todayIso,
  onChange,
  onRemove,
}) {
  const companyErrorId = `${company.id}-company-error`
  const dojErrorId = `${company.id}-doj-error`
  const lwdErrorId = `${company.id}-lwd-error`
  const presentHelpId = `${company.id}-present-help`

  return (
    <fieldset className="company-card" aria-label={`Company ${index + 1}`}>
      <div className="company-index" aria-hidden="true">
        {index + 1}
      </div>

      <div className="company-fields">
        <div className="field">
          <label htmlFor={`${company.id}-company`}>Company / Employer (optional)</label>
          <input
            id={`${company.id}-company`}
            name={`company-${index + 1}`}
            type="text"
            autoComplete="organization"
            maxLength={100}
            placeholder="e.g. Google, Microsoft, ABC Ltd."
            value={company.company}
            aria-invalid={errors.company ? true : undefined}
            aria-describedby={errors.company ? companyErrorId : undefined}
            onChange={(event) => onChange({ company: event.target.value })}
          />
          {errors.company ? (
            <p className="field-error" id={companyErrorId} role="alert">
              {errors.company}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor={`${company.id}-doj`}>Date of Joining</label>
          <input
            id={`${company.id}-doj`}
            name={`doj-${index + 1}`}
            type="date"
            min="1950-01-01"
            max={todayIso}
            value={company.doj}
            aria-invalid={errors.doj ? true : undefined}
            aria-describedby={errors.doj ? dojErrorId : undefined}
            onChange={(event) => onChange({ doj: event.target.value })}
          />
          {errors.doj ? (
            <p className="field-error" id={dojErrorId} role="alert">
              {errors.doj}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor={`${company.id}-lwd`}>Last Working Date</label>
          <input
            id={`${company.id}-lwd`}
            name={`lwd-${index + 1}`}
            type="date"
            min={company.doj || '1950-01-01'}
            max={todayIso}
            value={company.lwd}
            disabled={company.present}
            aria-invalid={errors.lwd ? true : undefined}
            aria-describedby={
              [errors.lwd ? lwdErrorId : null, company.present ? presentHelpId : null]
                .filter(Boolean)
                .join(' ') || undefined
            }
            onChange={(event) => onChange({ lwd: event.target.value })}
          />
          {company.present ? (
            <p className="sr-only" id={presentHelpId}>
              Present selected. Today’s date is used as the last working date.
            </p>
          ) : null}
          {errors.lwd ? (
            <p className="field-error" id={lwdErrorId} role="alert">
              {errors.lwd}
            </p>
          ) : null}
        </div>

        <div className="field field-present">
          <span className="field-present-spacer" aria-hidden="true">
            Present
          </span>
          <label className="present-toggle" htmlFor={`${company.id}-present`}>
            <input
              id={`${company.id}-present`}
              type="checkbox"
              checked={company.present}
              onChange={(event) => {
                const present = event.target.checked
                // Checking Present auto-fills today's date into Last Working Date.
                onChange(present ? { present: true, lwd: todayIso } : { present: false })
              }}
            />
            <span>Present</span>
          </label>
        </div>
      </div>

      <button
        type="button"
        className="icon-button remove-company"
        onClick={onRemove}
        disabled={!canRemove}
        aria-label={
          canRemove
            ? `Remove company ${index + 1}`
            : 'Cannot remove the only company'
        }
      >
        <IconTrash />
      </button>
    </fieldset>
  )
}
