export const TOOL_IDS = {
  experience: 'experience',
  anniversary: 'anniversary',
  salary: 'salary',
  notice: 'notice',
  gap: 'gap',
}

export const tools = [
  {
    id: TOOL_IDS.experience,
    title: 'Work Experience Calculator',
    shortTitle: 'Work Experience',
    description: 'Add multiple jobs and calculate total experience in years, months, and days.',
    badge: 'Popular',
    badgeTone: 'popular',
    features: [
      'Multiple employers in one total',
      'Current job with Present support',
      'Overlaps counted once',
      'Breakdown you can copy',
    ],
    cta: 'Calculate Experience',
    hash: 'tool-experience',
  },
  {
    id: TOOL_IDS.anniversary,
    title: 'Work Anniversary Calculator',
    shortTitle: 'Work Anniversary',
    description: 'Find completed service time, your next work anniversary, and days remaining.',
    badge: 'New',
    badgeTone: 'new',
    features: [
      'Years, months, and days of service',
      'Next anniversary date',
      'Days remaining countdown',
      'Leap-year aware dates',
    ],
    cta: 'Calculate Anniversary',
    hash: 'tool-anniversary',
  },
  {
    id: TOOL_IDS.salary,
    title: 'Salary Increment Calculator',
    shortTitle: 'Salary Increment',
    description: 'Compare current and new salary with increment amount and percentage.',
    badge: 'New',
    badgeTone: 'new',
    features: [
      'Increment by amount or percent',
      'Shows new total salary',
      'Monthly or annual salary',
      'Common world currencies',
    ],
    cta: 'Calculate Increment',
    hash: 'tool-salary',
  },
  {
    id: TOOL_IDS.notice,
    title: 'Notice Period Calculator',
    shortTitle: 'Notice Period',
    description: 'Estimate your last working day from resignation date and notice length.',
    badge: 'New',
    badgeTone: 'new',
    features: [
      'Notice length in days',
      'Calendar day counting',
      'Clear counting convention',
      'Not legal advice',
    ],
    cta: 'Calculate Last Day',
    hash: 'tool-notice',
  },
  {
    id: TOOL_IDS.gap,
    title: 'Career Gap Calculator',
    shortTitle: 'Career Gap',
    description: 'Measure time between jobs across one or more employment transitions.',
    badge: 'New',
    badgeTone: 'new',
    features: [
      'Multiple transitions',
      'Gap list in order',
      'Overlap detection',
      'Total gap summary',
    ],
    cta: 'Calculate Gaps',
    hash: 'tool-gap',
  },
]

export function getTool(id) {
  return tools.find((tool) => tool.id === id) || tools[0]
}
