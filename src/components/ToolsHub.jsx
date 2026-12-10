import { TOOL_IDS } from '../content/tools.js'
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

function scrollToActiveTool() {
  const panel = document.getElementById('active-tool')
  // The picker sits beside the panel, so only scroll when its top is out of view.
  if (!panel || panel.getBoundingClientRect().top >= 0) return
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  panel.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
}

export function ToolsHub({ selectedId, onSelect }) {
  function selectTool(id) {
    onSelect(id)
    window.requestAnimationFrame(scrollToActiveTool)
  }

  return (
    <section className="workspace" id="tools" aria-label="Calculators">
      <div className="container workspace-grid">
        <CalculatorPicker selectedId={selectedId} onSelect={selectTool} />
        <div className="workspace-main">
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
        </div>
      </div>
    </section>
  )
}
