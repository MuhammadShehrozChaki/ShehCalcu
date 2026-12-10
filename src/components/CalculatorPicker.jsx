import { tools } from '../content/tools.js'
import { IconAnniversary, IconCalendar, IconChart, IconGap, IconNotice } from './Icons.jsx'

const icons = {
  experience: IconCalendar,
  anniversary: IconAnniversary,
  salary: IconChart,
  notice: IconNotice,
  gap: IconGap,
}

export function CalculatorPicker({ selectedId, onSelect }) {
  return (
    <section className="section tools-picker" id="tools" aria-labelledby="tools-title">
      <div className="container">
        <div className="section-heading section-heading-center">
          <h2 id="tools-title">Choose Your Calculator</h2>
          <p>Pick a free career tool. Each calculator keeps its own inputs and results.</p>
        </div>

        <ul className="tool-grid">
          {tools.map((tool) => {
            const Icon = icons[tool.id]
            const selected = tool.id === selectedId
            return (
              <li key={tool.id}>
                <button
                  type="button"
                  className={selected ? 'tool-card is-selected' : 'tool-card'}
                  onClick={() => onSelect(tool.id)}
                  aria-pressed={selected}
                  aria-controls="active-tool"
                >
                  <span className="tool-card-icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <span className="tool-card-body">
                    <span className="tool-card-title">{tool.title}</span>
                    <span className="tool-card-desc">{tool.description}</span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
