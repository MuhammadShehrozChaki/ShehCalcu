import { formatDecimalYears, formatDuration } from '../lib/format.js'
import { ExperienceBreakdown } from './ExperienceBreakdown.jsx'

export function ResultSection({ result }) {
  const { total } = result

  return (
    <div className="result-grid" id="result">
      <article className="total-card" aria-labelledby="result-heading">
        <h2 id="result-heading" tabIndex={-1}>
          Your Total Experience
        </h2>
        <p className="result-figure">{formatDuration(total)}</p>
        <dl className="ledger">
          <div>
            <dt>Approx. years</dt>
            <dd>{formatDecimalYears(total.decimalYears)}</dd>
          </div>
          <div>
            <dt>Approx. months</dt>
            <dd>{total.approximateMonths.toLocaleString('en-US')}</dd>
          </div>
          <div>
            <dt>Total days</dt>
            <dd>{total.totalDays.toLocaleString('en-US')}</dd>
          </div>
        </dl>
      </article>
      <ExperienceBreakdown result={result} />
    </div>
  )
}
