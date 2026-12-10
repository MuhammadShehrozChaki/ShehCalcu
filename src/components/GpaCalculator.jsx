import { useState } from 'react'
import { LETTER_GRADES, MAX_POINTS, calculateGpa, validateGpaInputs } from '../lib/gpa.js'
import { getTool, TOOL_IDS } from '../content/tools.js'
import { Field, FormActions, InlineResult } from './FormBits.jsx'
import { IconGpa, IconPlus, IconTrash } from './Icons.jsx'
import { ToolShell } from './ToolShell.jsx'

let rowCounter = 0

function createCourse() {
  rowCounter += 1
  return { id: `course-${rowCounter}`, name: '', credits: '3', grade: '', customPoints: '' }
}

const startingCourses = () => [createCourse(), createCourse(), createCourse()]

export function GpaCalculator({ active = true }) {
  const tool = getTool(TOOL_IDS.gpa)
  const [courses, setCourses] = useState(startingCourses)
  const [previous, setPrevious] = useState({ cgpa: '', credits: '' })
  const [courseErrors, setCourseErrors] = useState([])
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState(null)
  const [status, setStatus] = useState('')

  function clearResult() {
    setCourseErrors([])
    setErrors({})
    setResult(null)
  }

  function updateCourse(id, patch) {
    setCourses((current) => current.map((course) => (course.id === id ? { ...course, ...patch } : course)))
    clearResult()
  }

  function addCourse() {
    setCourses((current) => [...current, createCourse()])
    clearResult()
    setStatus('Course added.')
  }

  function removeCourse(id) {
    setCourses((current) => (current.length === 1 ? current : current.filter((course) => course.id !== id)))
    clearResult()
    setStatus('Course removed.')
  }

  function reset() {
    setCourses(startingCourses())
    setPrevious({ cgpa: '', credits: '' })
    clearResult()
    setStatus('GPA calculator cleared.')
  }

  function onSubmit(event) {
    event.preventDefault()
    const validated = validateGpaInputs({
      courses,
      previousCgpaValue: previous.cgpa,
      previousCreditsValue: previous.credits,
    })
    setCourseErrors(validated.courseErrors)
    setErrors(validated.errors)
    if (validated.hasErrors) {
      setResult(null)
      setStatus('Please fix the highlighted fields before calculating.')
      return
    }
    const next = calculateGpa(validated.courses, validated.previous)
    setResult(next)
    setStatus(`Semester GPA: ${next.gpa.toFixed(2)}.`)
  }

  const copyText = result
    ? [
        `Semester GPA: ${result.gpa.toFixed(2)} (${result.credits} credit hours)`,
        result.cgpa != null ? `New CGPA: ${result.cgpa.toFixed(2)} (${result.totalCredits} credit hours)` : null,
        'Calculated with CalcRoom on a 4.0 scale.',
      ]
        .filter(Boolean)
        .join('\n')
    : ''

  return (
    <ToolShell tool={tool} icon={<IconGpa />} active={active}>
      <p className="sr-only" role="status">
        {status}
      </p>
      <form className="tool-form" onSubmit={onSubmit} noValidate>
        <div className="course-list">
          {courses.map((course, index) => {
            const rowErrors = courseErrors[index] || {}
            return (
              <fieldset className="course-row" key={course.id} aria-label={`Course ${index + 1}`}>
                <Field
                  id={`${course.id}-name`}
                  label={`Course ${index + 1} (optional)`}
                  type="text"
                  maxLength={60}
                  placeholder="e.g. Calculus"
                  value={course.name}
                  onChange={(event) => updateCourse(course.id, { name: event.target.value })}
                />
                <Field
                  id={`${course.id}-credits`}
                  label="Credit Hours"
                  type="number"
                  inputMode="decimal"
                  min="0.5"
                  step="0.5"
                  value={course.credits}
                  error={rowErrors.credits}
                  onChange={(event) => updateCourse(course.id, { credits: event.target.value })}
                />
                <Field id={`${course.id}-grade`} label="Grade" error={course.grade === 'custom' ? null : rowErrors.grade}>
                  {(props) => (
                    <select
                      {...props}
                      value={course.grade}
                      onChange={(event) => updateCourse(course.id, { grade: event.target.value })}
                    >
                      <option value="">Choose</option>
                      {LETTER_GRADES.map((item) => (
                        <option key={item.letter} value={item.letter}>
                          {item.letter} ({item.points.toFixed(2)})
                        </option>
                      ))}
                      <option value="custom">Other: type points</option>
                    </select>
                  )}
                </Field>
                {course.grade === 'custom' ? (
                  <Field
                    id={`${course.id}-points`}
                    label="Grade Points"
                    type="text"
                    inputMode="decimal"
                    placeholder="e.g. 3.5"
                    value={course.customPoints}
                    error={rowErrors.grade}
                    onChange={(event) => updateCourse(course.id, { customPoints: event.target.value })}
                  />
                ) : null}
                <button
                  type="button"
                  className="icon-button remove-company course-remove"
                  onClick={() => removeCourse(course.id)}
                  disabled={courses.length === 1}
                  aria-label={courses.length === 1 ? 'Cannot remove the only course' : `Remove course ${index + 1}`}
                >
                  <IconTrash />
                </button>
              </fieldset>
            )
          })}
        </div>

        <button type="button" className="btn btn-secondary btn-add-course" onClick={addCourse}>
          <IconPlus />
          Add Course
        </button>

        <fieldset className="segmented-field">
          <legend>Add to an Existing CGPA (optional)</legend>
          <div className="field-grid-2">
            <Field
              id="gpa-prev-cgpa"
              label="Current CGPA"
              type="text"
              inputMode="decimal"
              placeholder="e.g. 3.10"
              value={previous.cgpa}
              error={errors.previousCgpa}
              onChange={(event) => {
                setPrevious((current) => ({ ...current, cgpa: event.target.value }))
                clearResult()
              }}
            />
            <Field
              id="gpa-prev-credits"
              label="Credit Hours Completed"
              type="number"
              inputMode="decimal"
              min="1"
              placeholder="e.g. 45"
              value={previous.credits}
              error={errors.previousCredits}
              onChange={(event) => {
                setPrevious((current) => ({ ...current, credits: event.target.value }))
                clearResult()
              }}
            />
          </div>
        </fieldset>
        <p className="field-hint">
          Letter grades use the common {MAX_POINTS.toFixed(1)} table. If your university gives different
          points, choose Other and type them from your transcript.
        </p>

        <FormActions onReset={reset} submitLabel="Calculate GPA" />
      </form>

      {result ? (
        <InlineResult
          figure={`GPA ${result.gpa.toFixed(2)}`}
          copyText={copyText}
          metrics={[
            { label: 'Credit Hours This Semester', value: `${result.credits}` },
            { label: 'Quality Points', value: `${result.qualityPoints}` },
            ...(result.cgpa != null
              ? [{ label: 'New CGPA', value: `${result.cgpa.toFixed(2)} over ${result.totalCredits} credit hours` }]
              : []),
          ]}
        />
      ) : (
        <p className="empty-state">
          Add each course with its credit hours and grade to see your semester GPA. Add your current CGPA to
          see the new one.
        </p>
      )}
    </ToolShell>
  )
}
