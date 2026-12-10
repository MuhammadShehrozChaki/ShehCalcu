import { site } from '../content/site.js'
import { tools } from '../content/tools.js'
import { LogoMark } from './Icons.jsx'

const navLinks = [
  { href: '#top', label: 'Home' },
  { href: '#tools', label: 'Tools' },
  { href: '#about', label: 'About' },
  { href: '#faq', label: 'FAQ' },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a className="brand" href="#top">
            <span className="brand-mark">
              <LogoMark />
            </span>
            <span className="brand-name">{site.name}</span>
          </a>
          <p>{site.tagline}</p>
          <p className="footer-privacy">
            Calculator inputs stay in your browser. Theme preference may be saved locally.
          </p>
        </div>

        <nav className="footer-nav" aria-label="Footer">
          <p className="footer-heading">Navigate</p>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <nav className="footer-nav" aria-label="Calculators">
          <p className="footer-heading">Calculators</p>
          {tools.map((tool) => (
            <a key={tool.id} href={`#${tool.hash}`}>
              {tool.shortTitle}
            </a>
          ))}
        </nav>

        <nav className="footer-nav" aria-label="Legal">
          <p className="footer-heading">Legal</p>
          <a href="#privacy">Privacy</a>
          <a href="#about">About these tools</a>
        </nav>
      </div>
      <div className="container">
        <p className="copyright">
          © {year} {site.name}. All rights reserved. Notice-period estimates are not legal advice.
        </p>
      </div>
    </footer>
  )
}
