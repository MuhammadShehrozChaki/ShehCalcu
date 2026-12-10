/**
 * CGPA to percentage.
 *
 * There is no single official formula: universities publish their own. The
 * default is the plain ratio (CGPA / scale x 100). The 10-point scale also
 * offers the CBSE rule (CGPA x 9.5), which only applies to CBSE results.
 */

export const CGPA_SCALES = [4, 5, 10]

export const CGPA_FORMULAS = {
  ratio: {
    label: 'Ratio (CGPA ÷ scale × 100)',
    scales: [4, 5, 10],
    apply: (cgpa, scale) => (cgpa / scale) * 100,
    describe: (scale) => `CGPA ÷ ${scale} × 100`,
  },
  cbse: {
    label: 'CBSE (CGPA × 9.5)',
    scales: [10],
    apply: (cgpa) => cgpa * 9.5,
    describe: () => 'CGPA × 9.5',
  },
}

export function cgpaToPercentage({ cgpa, scale, formula = 'ratio' }) {
  const rule = CGPA_FORMULAS[formula]
  const percentage = Math.min(100, rule.apply(cgpa, scale))
  return { cgpa, scale, formula, percentage, explanation: rule.describe(scale) }
}

export function validateCgpaInputs({ cgpaValue, scale, formula }) {
  const errors = {}
  const raw = String(cgpaValue ?? '').trim()
  const cgpa = Number(raw)

  if (!raw) errors.cgpa = 'Please enter your CGPA.'
  else if (!/^\d+(\.\d+)?$/.test(raw) || !Number.isFinite(cgpa)) {
    errors.cgpa = 'Please enter a number, for example 3.25.'
  } else if (cgpa <= 0 || cgpa > scale) {
    errors.cgpa = `CGPA must be more than 0 and at most ${scale}.`
  }

  if (!CGPA_SCALES.includes(scale)) errors.scale = 'Choose a grading scale.'
  if (!CGPA_FORMULAS[formula]?.scales.includes(scale)) {
    errors.formula = 'This formula does not apply to the chosen scale.'
  }

  return { errors, cgpa, scale, formula }
}
