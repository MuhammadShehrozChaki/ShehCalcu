import { useState } from 'react'
import { marksPercentage, percentChange, percentOf, validatePercentageInputs } from '../lib/percentage.js'
import { getTool, TOOL_IDS } from '../content/tools.js'
import { Field, FormActions, InlineResult, Segmented } from './FormBits.jsx'
import { IconPercent } from './Icons.jsx'
import { ToolShell } from './ToolShell.jsx'

const MODES = {
  marks: {
    label: 'Marks',
    a: { label: 'Obtained Marks', placeholder: 'e.g. 873' },
    b: { label: 'Total Marks', placeholder: 'e.g. 1100' },
    submit: 'Calculate Percentage',
  },
  of: {
    label: 'Percent Of',
    a: { label: 'Percentage', placeholder: 'e.g. 15' },
    b: { label: 'Of This Number', placeholder: 'e.g. 80000' },
    submit: 'Calculate',
  },
  change: {
    label: 'Change',
    a: { label: 'Old Value', placeholder: 'e.g. 80000' },
    b: { label: 'New Value', placeholder: 'e.g. 92000' },
    submit: 'Calculate Change',
  },
}

const number = (value) => value.toLocaleString('en-US', { maximumFractionDigits: 2 })

export function PercentageCalculator({ active = true }) {
  const tool = getTool(TOOL_IDS.percentage)
  const [mode, setMode] = useState('marks')
  const [values, setValues] = useState({ a: '', b: '' })
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState(null)
  const [status, setStatus] = useState('')
  const config = MODES[mode]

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
    setValues({ a: '', b: '' })
    clearResult()
    setStatus('Percentage calculator cleared.')
  }

  function onSubmit(event) {
    event.preventDefault()
    const validated = validatePercentageInputs(mode, values)
    setErrors(validated.errors)
    if (Object.keys(validated.errors).length) {
      setResult(null)
      setStatus('Please fix the highlighted fields before calculating.')
      return
    }
    let next
    if (mode === 'marks') next = { mode, ...marksPercentage(validated.a, validated.b) }
    else if (mode === 'of') next = { mode, ...percentOf(validated.a, validated.b) }
    else next = { mode, ...percentChange(validated.a, validated.b) }
    setResult(next)
    setStatus('Result ready.')
  }

  let figure = ''
  let metrics = []
  let copyText = ''
  if (result?.mode === 'marks') {
    figure = `${number(result.percentage)}%`
    metrics = [
      { label: 'Marks', value: `${number(result.obtained)} out of ${number(result.total)}` },
      { label: 'Formula', value: 'Obtained ÷ total × 100' },
    ]
    copyText = `${number(result.obtained)} out of ${number(result.total)} = ${figure}. Calculated with CalcRoom.`
  } else if (result?.mode === 'of') {
    figure = number(result.result)
    metrics = [{ label: 'Calculation', value: `${number(result.percent)}% of ${number(result.value)}` }]
    copyText = `${number(result.percent)}% of ${number(result.value)} = ${figure}. Calculated with CalcRoom.`
  } else if (result) {
    const direction = result.change > 0 ? 'increase' : result.change < 0 ? 'decrease' : 'no change'
    figure = `${result.change > 0 ? '+' : ''}${number(result.change)}%`
    metrics = [
      { label: 'Direction', value: direction[0].toUpperCase() + direction.slice(1) },
      { label: 'Difference', value: `${result.difference > 0 ? '+' : ''}${number(result.difference)}` },
      { label: 'From → To', value: `${number(result.from)} → ${number(result.to)}` },
    ]
    copyText = `${number(result.from)} to ${number(result.to)}: ${figure} (${direction}). Calculated with CalcRoom.`
  }

  return (
    <ToolShell tool={tool} icon={<IconPercent />} active={active}>
      <p className="sr-only" role="status">
        {status}
      </p>
      <form className="tool-form" onSubmit={onSubmit} noValidate>
        <Segmented
          legend="Calculate"
          value={mode}
          options={Object.entries(MODES).map(([value, item]) => ({ value, label: item.label }))}
          onChange={(value) => {
            setMode(value)
            setValues({ a: '', b: '' })
            clearResult()
          }}
        />

        <div className="field-grid-2">
          <Field
            id="percent-a"
            label={config.a.label}
            type="text"
            inputMode="decimal"
            placeholder={config.a.placeholder}
            value={values.a}
            error={errors.a}
            onChange={update('a')}
          />
          <Field
            id="percent-b"
            label={config.b.label}
            type="text"
            inputMode="decimal"
            placeholder={config.b.placeholder}
            value={values.b}
            error={errors.b}
            onChange={update('b')}
          />
        </div>

        <FormActions onReset={reset} submitLabel={config.submit} />
      </form>

      {result ? (
        <InlineResult figure={figure} copyText={copyText} metrics={metrics} />
      ) : (
        <p className="empty-state">
          Turn marks into a percentage, find a percent of a number, or see the percent change between two values.
        </p>
      )}
    </ToolShell>
  )
}
