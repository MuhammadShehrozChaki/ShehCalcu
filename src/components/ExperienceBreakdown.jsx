import { useState } from 'react'
import { buildResultText, formatDuration, formatLongDate } from '../lib/format.js'
import { IconCopy } from './Icons.jsx'

export function ExperienceBreakdown({ result }) {
  const [copied, setCopied] = useState(false)

  async function copyResult() {
    const text = buildResultText(result)
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const area = document.createElement('textarea')
      area.value = text
      area.setAttribute('readonly', '')
      area.style.position = 'fixed'
      area.style.left = '-999px'
      document.body.appendChild(area)
      area.select()
      document.execCommand('copy')
      document.body.removeChild(area)
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2000)
  }

  return (
    <article className="breakdown-card" aria-labelledby="breakdown-title">
      <div className="breakdown-head">
        <h3 id="breakdown-title">Experience Breakdown</h3>
        <button type="button" className="copy-button" onClick={copyResult}>
          <IconCopy />
          {copied ? 'Copied' : 'Copy Result'}
        </button>
      </div>

      <div className="table-wrap">
        <table className="breakdown-table">
          <caption className="sr-only">Experience breakdown by company and total</caption>
          <thead>
            <tr>
              <th scope="col">#</th>
              <th scope="col">Company</th>
              <th scope="col">From – To</th>
              <th scope="col">Duration</th>
            </tr>
          </thead>
          <tbody>
            {result.breakdown.map((job, index) => (
              <tr key={`${job.company}-${index}`}>
                <td data-label="#">{index + 1}</td>
                <td data-label="Company">{job.company}</td>
                <td data-label="From – To">
                  {formatLongDate(job.start)} – {job.present ? 'Present' : formatLongDate(job.end)}
                </td>
                <td data-label="Duration">{formatDuration(job.duration)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th scope="row" colSpan={3}>
                Total Experience
              </th>
              <td data-label="Total Experience">{formatDuration(result.total)}</td>
            </tr>
          </tfoot>
        </table>
      </div>

      {result.overlapAdjusted ? (
        <p className="overlap-note">
          Overlapping dates were counted once, so the total can be shorter than adding each job together.
          Each row still shows the full length of that job.
        </p>
      ) : (
        <p className="overlap-note">
          Each row is that job’s own length. The total is calculated from the combined dates.
        </p>
      )}
    </article>
  )
}
