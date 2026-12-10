import { site } from '../content/site.js'
import { toolPath } from '../content/seo.js'
import { tools } from '../content/tools.js'
import { LogoMark } from './Icons.jsx'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a className="brand" href="/">
            <span className="brand-mark">
              <LogoMark size={30} />
            </span>
            <span className="brand-name">{site.name}</span>
          </a>
          <p>
            Calculator inputs stay in your browser. Only the theme choice is saved, on this device.
          </p>
          <p className="footer-links">
            <a href="#about">About</a>
            <a href="#privacy">Privacy</a>
            <a href="#faq">FAQ</a>
          </p>
        </div>

        <nav className="footer-tools" aria-label="All calculators">
          <p className="footer-heading">All calculators</p>
          <ul>
            {tools.map((tool) => (
              <li key={tool.id}>
                <a href={toolPath(tool.id)}>{tool.shortTitle}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="container">
        <p className="copyright">
          © {year} {site.name}. Notice-period and age-limit results are estimates, not legal advice.
        </p>
      </div>
    </footer>
  )
}
