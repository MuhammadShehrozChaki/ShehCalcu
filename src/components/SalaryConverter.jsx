import { useState } from 'react'
import { CURRENCIES, formatMoney } from '../lib/salary.js'
import { PAY_PERIODS, convertSalary, validateSalaryConvertInputs } from '../lib/salaryConvert.js'
import { getTool, TOOL_IDS } from '../content/tools.js'
import { Field, FormActions, InlineResult } from './FormBits.jsx'
import { IconConvert } from './Icons.jsx'
import { ToolShell } from './ToolShell.jsx'

const EMPTY = { amount: '', period: 'monthly', currency: 'PKR', hours: '40', days: '5' }

export function SalaryConverter({ active = true }) {
  const tool = getTool(TOOL_IDS.salaryConvert)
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
    setStatus('Salary converter cleared.')
  }

  function onSubmit(event) {
    event.preventDefault()
    const validated = validateSalaryConvertInputs({
      amountValue: values.amount,
      period: values.period,
      hoursValue: values.hours,
      daysValue: values.days,
    })
    setErrors(validated.errors)
    if (Object.keys(validated.errors).length) {
      setResult(null)
      setStatus('Please fix the highlighted fields before converting.')
      return
    }
    const next = convertSalary(validated)
    setResult({ ...next, currency: values.currency })
    setStatus(`Annual pay: ${formatMoney(next.values.annual, values.currency)}.`)
  }

  const money = (amount) => formatMoney(amount, result.currency)
  const copyText = result
    ? [
        ...PAY_PERIODS.map((item) => `${item.label}: ${money(result.values[item.id])}`),
        `Based on ${result.hoursPerWeek} hours and ${result.daysPerWeek} days a week, 52 weeks a year.`,
        'Calculated in the browser with CalcRoom.',
      ].join('\n')
    : ''

  return (
    <ToolShell tool={tool} icon={<IconConvert />} active={active}>
      <p className="sr-only" role="status">
        {status}
      </p>
      <form className="tool-form" onSubmit={onSubmit} noValidate>
        <div className="field-grid-2">
          <Field
            id="convert-amount"
            label="Pay Amount"
            type="text"
            inputMode="decimal"
            placeholder="e.g. 150000"
            value={values.amount}
            error={errors.amount}
            onChange={update('amount')}
          />
          <Field id="convert-period" label="This Amount Is" error={errors.period}>
            {(props) => (
              <select {...props} value={values.period} onChange={update('period')}>
                {PAY_PERIODS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
            )}
          </Field>
        </div>

        <Field id="convert-currency" label="Currency">
          {(props) => (
            <select {...props} value={values.currency} onChange={update('currency')}>
              {CURRENCIES.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.label}
                </option>
              ))}
            </select>
          )}
        </Field>

        <div className="field-grid-2">
          <Field
            id="convert-hours"
            label="Hours per Week"
            type="number"
            inputMode="decimal"
            min="1"
            max="168"
            value={values.hours}
            error={errors.hours}
            onChange={update('hours')}
          />
          <Field
            id="convert-days"
            label="Days per Week"
            type="number"
            inputMode="numeric"
            min="1"
            max="7"
            value={values.days}
            error={errors.days}
            onChange={update('days')}
          />
        </div>
        <p className="field-hint">
          A year is 52 weeks and 12 months. Overtime, bonuses and unpaid leave are not included.
        </p>

        <FormActions onReset={reset} submitLabel="Convert Salary" />
      </form>

      {result ? (
        <InlineResult
          figure={`${money(result.values.annual)} a year`}
          copyText={copyText}
          metrics={PAY_PERIODS.filter((item) => item.id !== 'annual').map((item) => ({
            label: item.label,
            value: money(result.values[item.id]),
          }))}
          note="Currency is used for formatting only. Values are not converted between currencies."
        />
      ) : (
        <p className="empty-state">Enter your pay and its period to see hourly, daily, weekly, monthly and annual figures.</p>
      )}
    </ToolShell>
  )
}
