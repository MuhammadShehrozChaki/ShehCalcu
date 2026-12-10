import { toolPath } from '../content/seo.js'
import { TOOL_GROUPS, tools } from '../content/tools.js'
import {
  IconAge,
  IconAnniversary,
  IconCalendar,
  IconCap,
  IconChart,
  IconClockCalc,
  IconConvert,
  IconDateCalc,
  IconDecimal,
  IconGap,
  IconGpa,
  IconNotice,
  IconPercent,
  IconWorkdays,
} from './Icons.jsx'

export const toolIcons = {
  experience: IconCalendar,
  anniversary: IconAnniversary,
  salary: IconChart,
  notice: IconNotice,
  gap: IconGap,
  decimal: IconDecimal,
  age: IconAge,
  workdays: IconWorkdays,
  'salary-convert': IconConvert,
  cgpa: IconCap,
  date: IconDateCalc,
  time: IconClockCalc,
  gpa: IconGpa,
  percentage: IconPercent,
}

const grouped = TOOL_GROUPS.map((group) => ({
  ...group,
  items: tools.filter((tool) => tool.group === group.id),
}))

/**
 * Phones get a native select (one tap, the OS picker lists all 14);
 * wider screens get the full list beside the calculator.
 */
export function CalculatorPicker({ selectedId, onSelect }) {
  return (
    <div className="picker">
      <div className="picker-select field">
        <label htmlFor="picker-select">Calculator</label>
        <select id="picker-select" value={selectedId} onChange={(event) => onSelect(event.target.value)}>
          {grouped.map((group) => (
            <optgroup key={group.id} label={group.title}>
              {group.items.map((tool) => (
                <option key={tool.id} value={tool.id}>
                  {tool.title}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>

      <nav className="picker-list" aria-label="Calculators">
        {grouped.map((group) => (
          <div className="picker-group" key={group.id}>
            <h2 className="picker-group-title" id={`picker-group-${group.id}`}>
              {group.title}
            </h2>
            <ul aria-labelledby={`picker-group-${group.id}`}>
              {group.items.map((tool) => {
                const Icon = toolIcons[tool.id]
                const selected = tool.id === selectedId
                return (
                  <li key={tool.id}>
                    <a
                      href={toolPath(tool.id)}
                      className={selected ? 'picker-link is-selected' : 'picker-link'}
                      aria-current={selected ? 'true' : undefined}
                      onClick={(event) => {
                        event.preventDefault()
                        onSelect(tool.id)
                      }}
                    >
                      <Icon size={18} />
                      <span>{tool.shortTitle}</span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>
    </div>
  )
}
