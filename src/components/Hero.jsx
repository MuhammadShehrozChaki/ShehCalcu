import { IconCheck, IconSpark } from './Icons.jsx'
import { HeroArt } from './HeroArt.jsx'

const benefits = ['Multiple Companies', 'Accurate Calculation', 'Current Job Supported']

export function Hero() {
  return (
    <section className="hero" aria-labelledby="page-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <IconSpark size={15} />
            Professional Tools for Your Career
          </p>
          <h1 id="page-title">Work Experience Calculator</h1>
          <p className="lede">
            Calculate your total professional experience from multiple jobs in years, months, and days.
          </p>
          <ul className="benefit-list">
            {benefits.map((benefit) => (
              <li key={benefit}>
                <span className="benefit-icon">
                  <IconCheck size={14} />
                </span>
                {benefit}
              </li>
            ))}
          </ul>
        </div>
        <HeroArt />
      </div>
    </section>
  )
}
