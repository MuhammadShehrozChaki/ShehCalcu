import { IconCheck, IconSpark } from './Icons.jsx'
import { HeroArt } from './HeroArt.jsx'

const benefits = ['No sign-up required', '100% Free', 'Instant results']

export function Hero() {
  return (
    <section className="hero" aria-labelledby="page-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <IconSpark size={15} />
            5 Free Tools
          </p>
          <h1 id="page-title">Your Career, Calculated.</h1>
          <p className="lede">
            Free career and employment calculators for work experience, anniversaries, salary
            increments, notice periods, and career gaps—accurate results in seconds.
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
          <p className="hero-cta-row">
            <a className="btn btn-primary" href="#tools">
              Choose a calculator
            </a>
          </p>
        </div>
        <div className="hero-visual">
          <HeroArt />
          <p className="hero-caption" aria-hidden="true">
            Better tools for your career journey.
          </p>
        </div>
      </div>
    </section>
  )
}
