import { site } from '../content/site.js'
import { toolPath, toolSeo } from '../content/seo.js'
import { getTool, tools } from '../content/tools.js'

function Privacy() {
  return (
    <>
      <h3 id="privacy">Privacy</h3>
      <p>
        Calculator inputs are processed in your browser and are not stored by {site.name}. Theme
        preference may be saved in local storage so the light or dark look persists. There is no account
        and no server-side storage of employment or salary values.
      </p>
    </>
  )
}

/** Home: every calculator explained, each linking to its own page. Tool page: only that calculator. */
export function SeoContent({ pageToolId = null }) {
  if (pageToolId) {
    const tool = getTool(pageToolId)
    return (
      <section className="section seo-section" id="about" aria-labelledby="about-title">
        <div className="container narrow">
          <h2 id="about-title">How the {tool.title} works</h2>
          <div className="prose">
            {toolSeo[pageToolId].about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <Privacy />
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section seo-section" id="about" aria-labelledby="about-title">
      <div className="container narrow">
        <h2 id="about-title">About {site.name} career calculators</h2>
        <div className="prose">
          <h3>What is {site.name}?</h3>
          <p>
            {site.name} is a free set of career and study calculators. Use it to calculate years of
            experience, check an age limit for a job, count working days, convert a salary, or work out a
            GPA, CGPA or percentage. Each calculator has its own page below.
          </p>

          {tools.map((tool) => (
            <div key={tool.id}>
              <h3>
                <a href={toolPath(tool.id)}>{tool.title}</a>
              </h3>
              {toolSeo[tool.id].about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          ))}

          <Privacy />
        </div>
      </div>
    </section>
  )
}
