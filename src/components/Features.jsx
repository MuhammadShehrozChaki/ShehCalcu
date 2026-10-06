import { IconCheck, IconStar } from './Icons.jsx'

const features = [
  'Calculate total work experience from joining and last working dates',
  'Add multiple employers',
  'Current job support with Present',
  'Overlapping employment is counted once',
  'Results in years, months, and days',
  'Approximate totals in years, months, and exact days',
  'Mobile friendly layout',
  'Fast calculation in your browser',
  'No account required',
  'Employment details are not stored',
]

export function Features() {
  return (
    <section className="section" id="features" aria-labelledby="features-title">
      <div className="container">
        <div className="feature-card">
          <div className="section-heading">
            <h2 id="features-title">
              <span className="heading-icon heading-icon-green" aria-hidden="true">
                <IconStar />
              </span>
              Key Features
            </h2>
            <p>Everything you need to total your professional experience, and nothing you don’t.</p>
          </div>
          <ul className="feature-list">
            {features.map((feature) => (
              <li key={feature}>
                <span className="feature-check" aria-hidden="true">
                  <IconCheck size={15} />
                </span>
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
