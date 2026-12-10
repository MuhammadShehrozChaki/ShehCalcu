import { IconCheck } from './Icons.jsx'
import { HeroArt } from './HeroArt.jsx'

const benefits = ['No sign-up', 'Free', 'Runs in your browser']

export function Hero() {
  return (
    <section className="hero" aria-labelledby="page-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <h1 id="page-title">Your Career, Calculated.</h1>
          <p className="lede">
            Ten calculators for job seekers and employees: work experience, age limits for jobs,
            working days, salary, CGPA and more. Enter your details and see the result straight away.
          </p>
          <ul className="benefit-list">
            {benefits.map((benefit) => (
              <li key={benefit}>
                <span className="benefit-icon" aria-hidden="true">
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
        </div>
      </div>
    </section>
  )
}
