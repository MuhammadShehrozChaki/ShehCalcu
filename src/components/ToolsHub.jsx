import { useEffect, useState } from 'react'
import { TOOL_IDS, getTool } from '../content/tools.js'
import { AgeCalculator } from './AgeCalculator.jsx'
import { AnniversaryCalculator } from './AnniversaryCalculator.jsx'
import { CalculatorPicker } from './CalculatorPicker.jsx'
import { CgpaCalculator } from './CgpaCalculator.jsx'
import { DateCalculator } from './DateCalculator.jsx'
import { DecimalExperienceCalculator } from './DecimalExperienceCalculator.jsx'
import { ExperienceCalculator } from './ExperienceCalculator.jsx'
import { GapCalculator } from './GapCalculator.jsx'
import { GpaCalculator } from './GpaCalculator.jsx'
import { NoticeCalculator } from './NoticeCalculator.jsx'
import { PercentageCalculator } from './PercentageCalculator.jsx'
import { SalaryCalculator } from './SalaryCalculator.jsx'
import { SalaryConverter } from './SalaryConverter.jsx'
import { TimeCalculator } from './TimeCalculator.jsx'
import { WorkingDaysCalculator } from './WorkingDaysCalculator.jsx'

function toolIdFromHash(hash) {
  const value = hash.replace(/^#/, '')
  if (!value.startsWith('tool-')) return null
  const id = value.slice(5)
  return getTool(id).id === id ? id : null
}

function scrollToActiveTool() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById('active-tool')?.scrollIntoView({
    behavior: reduceMotion ? 'auto' : 'smooth',
    block: 'start',
  })
}

export function ToolsHub() {
  const [selectedId, setSelectedId] = useState(() => {
    if (typeof window === 'undefined') return TOOL_IDS.experience
    return toolIdFromHash(window.location.hash) || TOOL_IDS.experience
  })

  useEffect(() => {
    function syncFromHash() {
      const fromHash = toolIdFromHash(window.location.hash)
      if (fromHash) setSelectedId(fromHash)
    }
    window.addEventListener('hashchange', syncFromHash)
    return () => window.removeEventListener('hashchange', syncFromHash)
  }, [])

  useEffect(() => {
    if (!toolIdFromHash(window.location.hash)) return undefined
    const frame = window.requestAnimationFrame(scrollToActiveTool)
    return () => window.cancelAnimationFrame(frame)
  }, [selectedId])

  function selectTool(id) {
    setSelectedId(id)
    const tool = getTool(id)
    window.history.replaceState(null, '', `#${tool.hash}`)
    window.requestAnimationFrame(scrollToActiveTool)
  }

  return (
    <>
      <CalculatorPicker selectedId={selectedId} onSelect={selectTool} />
      {/* Keep each calculator mounted so inputs/results survive tool switches. */}
      <ExperienceCalculator active={selectedId === TOOL_IDS.experience} />
      <AnniversaryCalculator active={selectedId === TOOL_IDS.anniversary} />
      <SalaryCalculator active={selectedId === TOOL_IDS.salary} />
      <NoticeCalculator active={selectedId === TOOL_IDS.notice} />
      <GapCalculator active={selectedId === TOOL_IDS.gap} />
      <DecimalExperienceCalculator active={selectedId === TOOL_IDS.decimal} />
      <AgeCalculator active={selectedId === TOOL_IDS.age} />
      <WorkingDaysCalculator active={selectedId === TOOL_IDS.workdays} />
      <SalaryConverter active={selectedId === TOOL_IDS.salaryConvert} />
      <CgpaCalculator active={selectedId === TOOL_IDS.cgpa} />
      <DateCalculator active={selectedId === TOOL_IDS.date} />
      <TimeCalculator active={selectedId === TOOL_IDS.time} />
      <GpaCalculator active={selectedId === TOOL_IDS.gpa} />
      <PercentageCalculator active={selectedId === TOOL_IDS.percentage} />
    </>
  )
}
