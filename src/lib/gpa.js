/**
 * Semester GPA and cumulative CGPA on a 4.0 scale.
 *
 * GPA = sum(credit hours x grade points) / sum(credit hours).
 * The letter grades below are the common 4.0 table; universities differ,
 * so every course can also take grade points typed in directly.
 */

export const MAX_POINTS = 4

export const LETTER_GRADES = [
  { letter: 'A', points: 4 },
  { letter: 'A-', points: 3.67 },
  { letter: 'B+', points: 3.33 },
  { letter: 'B', points: 3 },
  { letter: 'B-', points: 2.67 },
  { letter: 'C+', points: 2.33 },
  { letter: 'C', points: 2 },
  { letter: 'C-', points: 1.67 },
  { letter: 'D+', points: 1.33 },
  { letter: 'D', points: 1 },
  { letter: 'F', points: 0 },
]

const round2 = (value) => Math.round(value * 100) / 100

export function calculateGpa(courses, previous = null) {
  const credits = courses.reduce((sum, course) => sum + course.credits, 0)
  const qualityPoints = courses.reduce((sum, course) => sum + course.credits * course.points, 0)
  const gpa = qualityPoints / credits

  let cgpa = null
  if (previous) {
    const totalCredits = previous.credits + credits
    cgpa = round2((previous.cgpa * previous.credits + qualityPoints) / totalCredits)
  }

  return {
    gpa: round2(gpa),
    credits,
    qualityPoints: round2(qualityPoints),
    cgpa,
    totalCredits: previous ? previous.credits + credits : credits,
  }
}

function readPoints(course) {
  if (course.grade !== 'custom') {
    return LETTER_GRADES.find((item) => item.letter === course.grade)?.points ?? null
  }
  const raw = String(course.customPoints ?? '').trim()
  if (!/^\d+(\.\d+)?$/.test(raw)) return null
  const value = Number(raw)
  return value <= MAX_POINTS ? value : null
}

export function validateGpaInputs({ courses, previousCgpaValue, previousCreditsValue }) {
  const courseErrors = courses.map(() => ({}))
  const parsed = courses.map((course, index) => {
    const errors = courseErrors[index]
    const credits = Number(course.credits)
    if (course.credits === '' || course.credits == null) errors.credits = 'Enter credit hours.'
    else if (!Number.isFinite(credits) || credits <= 0 || credits > 30) {
      errors.credits = 'Credit hours must be more than 0 and at most 30.'
    }
    const points = readPoints(course)
    if (!course.grade) errors.grade = 'Choose a grade.'
    else if (points == null) errors.grade = `Enter grade points from 0 to ${MAX_POINTS}.`
    return { credits, points }
  })

  const errors = {}
  let previous = null
  const hasCgpa = String(previousCgpaValue ?? '').trim() !== ''
  const hasCredits = String(previousCreditsValue ?? '').trim() !== ''
  if (hasCgpa || hasCredits) {
    const cgpa = Number(previousCgpaValue)
    const credits = Number(previousCreditsValue)
    if (!hasCgpa) errors.previousCgpa = 'Enter your current CGPA, or clear both fields.'
    else if (!Number.isFinite(cgpa) || cgpa < 0 || cgpa > MAX_POINTS) {
      errors.previousCgpa = `CGPA must be from 0 to ${MAX_POINTS}.`
    }
    if (!hasCredits) errors.previousCredits = 'Enter credit hours completed, or clear both fields.'
    else if (!Number.isFinite(credits) || credits <= 0 || credits > 400) {
      errors.previousCredits = 'Credit hours completed must be more than 0 and at most 400.'
    }
    if (!errors.previousCgpa && !errors.previousCredits) previous = { cgpa, credits }
  }

  const hasErrors = courseErrors.some((item) => Object.keys(item).length) || Object.keys(errors).length > 0
  return { courseErrors, errors, hasErrors, courses: parsed, previous }
}
