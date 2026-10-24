import { IconBolt, IconGlobe, IconPhone, IconShield } from './Icons.jsx'

const benefits = [
  {
    title: 'Fast & Easy',
    text: 'Get results in seconds.',
    icon: IconBolt,
  },
  {
    title: 'Mobile Friendly',
    text: 'Works perfectly on all devices.',
    icon: IconPhone,
  },
  {
    title: 'No Data Stored',
    text: 'Your privacy matters.',
    icon: IconShield,
  },
  {
    title: 'Global Support',
    text: 'Works with all date formats.',
    icon: IconGlobe,
  },
]

export function Benefits() {
  return (
    <section className="section benefits-section" id="features" aria-labelledby="benefits-title">
      <div className="container">
        <h2 id="benefits-title" className="sr-only">
          Why use ExpCalc
        </h2>
        <ul className="benefits-bar">
          {benefits.map((item) => {
            const Icon = item.icon
            return (
              <li key={item.title}>
                <span className="benefits-icon" aria-hidden="true">
                  <Icon />
                </span>
                <span>
                  <strong>{item.title}</strong>
                  <span>{item.text}</span>
                </span>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
