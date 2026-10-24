import { useEffect, useState } from 'react'
import { calculateExperience, parseISODate, toISODate, todayDate } from '../lib/experience.js'
import { formatDuration } from '../lib/format.js'
import { hasErrors, validateCompanies } from '../lib/validation.js'
import { getTool, TOOL_IDS } from '../content/tools.js'
import { IconArrow, IconCalculator, IconClipboard, IconPlus, IconRefresh } from './Icons.jsx'
import { CompanyEntry } from './CompanyEntry.jsx'
import { ResultSection } from './ResultSection.jsx'
import { ToolShell } from './ToolShell.jsx'

let companyCounter = 0

function createCompany() {
  companyCounter += 1
  const id =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `company-${companyCounter}`
  return {
    id,
    company: '',
    doj: '',
    lwd: '',
    present: false,
  }
}

export function ExperienceCalculator({ active = true }) {
  const tool = getTool(TOOL_IDS.experience)
  const [companies, setCompanies] = useState(() => [createCompany()])
  const [errors, setErrors] = useState([])
  const [result, setResult] = useState(null)
  const [status, setStatus] = useState('')
  const [focusToken, setFocusToken] = useState(0)
  const todayIso = toISODate(todayDate())

  useEffect(() => {
    if (!focusToken) return undefined
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById('result')?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start',
    })
    document.getElementById('result-heading')?.focus({ preventScroll: true })
    return undefined
  }, [focusToken])

  function updateCompany(id, patch) {
    setCompanies((current) => current.map((item) => (item.id === id ? { ...item, ...patch } : item)))
    setErrors([])
    setResult(null)
    setStatus('')
  }

  function addCompany() {
    setCompanies((current) => {
      const next = [...current, createCompany()]
      setStatus(`Company ${next.length} added.`)
      return next
    })
    setErrors([])
    setResult(null)
  }

  function removeCompany(id) {
    setCompanies((current) => {
      if (current.length === 1) return current
      const next = current.filter((item) => item.id !== id)
      setStatus(`Company removed. ${next.length} ${next.length === 1 ? 'company remains' : 'companies remain'}.`)
      return next
    })
    setErrors([])
    setResult(null)
  }

  function clearAll() {
    setCompanies([createCompany()])
    setErrors([])
    setResult(null)
    setStatus('Calculator cleared.')
  }

  function onSubmit(event) {
    event.preventDefault()
    const today = todayDate()
    const nextErrors = validateCompanies(companies, today)
    setErrors(nextErrors)

    if (hasErrors(nextErrors)) {
      setResult(null)
      setStatus('Please fix the highlighted fields before calculating.')
      const index = nextErrors.findIndex((item) => Object.keys(item).length > 0)
      const field = Object.keys(nextErrors[index])[0]
      document.getElementById(`${companies[index].id}-${field}`)?.focus()
      return
    }

    const jobs = companies.map((company, index) => ({
      company: company.company.trim() || `Company ${index + 1}`,
      start: parseISODate(company.doj),
      end: company.present ? today : parseISODate(company.lwd),
      present: company.present,
    }))

    const nextResult = calculateExperience(jobs)
    setResult(nextResult)
    setStatus(`Your total experience is ${formatDuration(nextResult.total)}.`)
    setFocusToken((value) => value + 1)
  }

  return (
    <ToolShell tool={tool} icon={<IconClipboard />} active={active}>
      <p className="sr-only" role="status">
        {status}
      </p>
      <form className="tool-form" onSubmit={onSubmit} noValidate>
        <div className="company-list">
          {companies.map((company, index) => (
            <CompanyEntry
              key={company.id}
              company={company}
              index={index}
              canRemove={companies.length > 1}
              errors={errors[index]}
              todayIso={todayIso}
              onChange={(patch) => updateCompany(company.id, patch)}
              onRemove={() => removeCompany(company.id)}
            />
          ))}
        </div>

        <div className="calc-actions tool-actions">
          <button type="button" className="btn btn-secondary btn-add" onClick={addCompany}>
            <IconPlus />
            Add Another Company
          </button>
          <button type="button" className="btn btn-ghost" onClick={clearAll}>
            <IconRefresh />
            Clear All
          </button>
          <button type="submit" className="btn btn-primary btn-gradient">
            <IconCalculator />
            Calculate Experience
            <IconArrow size={16} />
          </button>
        </div>

        <p className="privacy-note">
          Your employment information is processed in your browser and is not stored by this calculator.
        </p>
      </form>

      {result ? <ResultSection result={result} /> : (
        <p className="empty-state">Add one or more employers, then calculate to see total experience.</p>
      )}
    </ToolShell>
  )
}
