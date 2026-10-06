const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function unit(value, singular, plural) {
  return `${value} ${value === 1 ? singular : plural}`
}

export function formatDuration(parts) {
  return [
    unit(parts.years, 'Year', 'Years'),
    unit(parts.months, 'Month', 'Months'),
    unit(parts.days, 'Day', 'Days'),
  ].join(' ')
}

export function formatLongDate(date) {
  const day = String(date.getDate()).padStart(2, '0')
  return `${day} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`
}

export function formatDecimalYears(decimalYears) {
  if (decimalYears > 0 && decimalYears < 0.005) return '< 0.01'
  return decimalYears.toFixed(2)
}

export function buildResultText(result) {
  const lines = [
    `Total experience: ${formatDuration(result.total)}`,
    '',
    'Breakdown:',
  ]

  result.breakdown.forEach((job, index) => {
    const endLabel = job.present ? 'Present' : formatLongDate(job.end)
    lines.push(
      `${index + 1}. ${job.company}: ${formatLongDate(job.start)} – ${endLabel} (${formatDuration(job.duration)})`,
    )
  })

  lines.push('')
  lines.push(`Total: ${formatDuration(result.total)}`)
  if (result.overlapAdjusted) {
    lines.push('Overlapping dates were counted once in the total.')
  }
  lines.push('Calculated in the browser with ExpCalc. Employment details were not stored.')
  return lines.join('\n')
}
