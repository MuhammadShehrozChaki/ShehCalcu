import { formatDecimalYears, formatDuration } from '../lib/format.js'
import { IconTrophy } from './Icons.jsx'
import { ExperienceBreakdown } from './ExperienceBreakdown.jsx'

export function ResultSection({ result }) {
  const { total } = result

  return (
    <div className="result-grid" id="result">
      <article className="total-card" aria-labelledby="result-heading">
        <div className="trophy" aria-hidden="true">
          <IconTrophy />
        </div>
        <h2 id="result-heading" tabIndex={-1}>
          Your Total Experience
        </h2>
        <p className="result-figure">{formatDuration(total)}</p>
        <ul className="stat-row">
          <li>≈ {formatDecimalYears(total.decimalYears)} Years</li>
          <li>≈ {total.approximateMonths} Months</li>
          <li>≈ {total.totalDays.toLocaleString('en-US')} Days</li>
        </ul>
      </article>
      <ExperienceBreakdown result={result} />
    </div>
  )
}
