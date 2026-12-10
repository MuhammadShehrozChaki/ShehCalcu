import { useState } from 'react'
import { CGPA_FORMULAS, CGPA_SCALES, cgpaToPercentage, validateCgpaInputs } from '../lib/cgpa.js'
import { getTool, TOOL_IDS } from '../content/tools.js'
import { Field, FormActions, InlineResult } from './FormBits.jsx'
import { IconCap } from './Icons.jsx'
import { ToolShell } from './ToolShell.jsx'

const EMPTY = { cgpa: '', scale: '4', formula: 'ratio' }

export function CgpaCalculator({ active = true }) {
  const tool = getTool(TOOL_IDS.cgpa)
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState(null)
  const [status, setStatus] = useState('')
  const scale = Number(values.scale)
  const formulas = Object.entries(CGPA_FORMULAS).filter(([, rule]) => rule.scales.includes(scale))

  function update(key) {
    return (event) => {
      const value = event.target.value
      setValues((current) => {
        const next = { ...current, [key]: value }
        // CBSE only exists on the 10-point scale; fall back to the ratio elsewhere.
        if (key === 'scale' && !CGPA_FORMULAS[next.formula].scales.includes(Number(value))) {
          next.formula = 'ratio'
        }
        return next
      })
      setErrors({})
      setResult(null)
    }
  }

  function reset() {
    setValues(EMPTY)
    setErrors({})
    setResult(null)
    setStatus('CGPA calculator cleared.')
  }

  function onSubmit(event) {
    event.preventDefault()
    const validated = validateCgpaInputs({ cgpaValue: values.cgpa, scale, formula: values.formula })
    setErrors(validated.errors)
    if (Object.keys(validated.errors).length) {
      setResult(null)
      setStatus('Please fix the highlighted fields before calculating.')
      return
    }
    const next = cgpaToPercentage(validated)
    setResult(next)
    setStatus(`Percentage: ${next.percentage.toFixed(2)}%.`)
  }

  const copyText = result
    ? [
        `CGPA ${result.cgpa} out of ${result.scale} = ${result.percentage.toFixed(2)}%`,
        `Formula: ${result.explanation}`,
        'Calculated in the browser with CalcRoom. Check your university’s own formula.',
      ].join('\n')
    : ''

  return (
    <ToolShell tool={tool} icon={<IconCap />} active={active}>
      <p className="sr-only" role="status">
        {status}
      </p>
      <form className="tool-form" onSubmit={onSubmit} noValidate>
        <div className="field-grid-2">
          <Field
            id="cgpa-value"
            label="Your CGPA"
            type="text"
            inputMode="decimal"
            placeholder={scale === 10 ? 'e.g. 8.4' : 'e.g. 3.25'}
            value={values.cgpa}
            error={errors.cgpa}
            onChange={update('cgpa')}
          />
          <Field id="cgpa-scale" label="Out Of" error={errors.scale}>
            {(props) => (
              <select {...props} value={values.scale} onChange={update('scale')}>
                {CGPA_SCALES.map((item) => (
                  <option key={item} value={item}>
                    {item.toFixed(1)}
                  </option>
                ))}
              </select>
            )}
          </Field>
        </div>

        {formulas.length > 1 ? (
          <Field id="cgpa-formula" label="Formula" error={errors.formula}>
            {(props) => (
              <select {...props} value={values.formula} onChange={update('formula')}>
                {formulas.map(([key, rule]) => (
                  <option key={key} value={key}>
                    {rule.label}
                  </option>
                ))}
              </select>
            )}
          </Field>
        ) : null}
        <p className="field-hint">
          Universities set their own conversion rules, and many print them on the transcript. Use
          theirs when a form asks for an official percentage.
        </p>

        <FormActions onReset={reset} submitLabel="Convert to Percentage" />
      </form>

      {result ? (
        <InlineResult
          figure={`${result.percentage.toFixed(2)}%`}
          copyText={copyText}
          metrics={[
            { label: 'CGPA', value: `${result.cgpa} out of ${result.scale}` },
            { label: 'Formula', value: result.explanation },
          ]}
        />
      ) : (
        <p className="empty-state">Enter your CGPA and its scale to see the percentage.</p>
      )}
    </ToolShell>
  )
}
