import { IconChevron, IconGear } from './Icons.jsx'

const steps = [
  {
    title: 'Enter Company Details',
    text: 'Add the employer name, the date you joined, and the date you left.',
  },
  {
    title: 'Add More Companies',
    text: 'Use Add Another Company for every other job you want included.',
  },
  {
    title: 'Click Calculate',
    text: 'ExpCalc checks the dates and measures each employment period.',
  },
  {
    title: 'View Your Experience',
    text: 'See your total in years, months, and days, plus a breakdown by company.',
  },
]

export function HowItWorks() {
  return (
    <section className="section" id="how-it-works" aria-labelledby="how-title">
      <div className="container">
        <div className="section-heading">
          <h2 id="how-title">
            <span className="heading-icon" aria-hidden="true">
              <IconGear />
            </span>
            How It Works
          </h2>
          <p>Four steps to calculate your work experience.</p>
        </div>
        <ol className="steps">
          {steps.map((step, index) => (
            <li key={step.title} className="step-item">
              <article className="step-card">
                <span className="step-number" aria-hidden="true">
                  {index + 1}
                </span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
              {index < steps.length - 1 ? (
                <span className="step-arrow" aria-hidden="true">
                  <IconChevron />
                </span>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
