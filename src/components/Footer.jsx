import { site } from '../content/site.js'
import { LogoMark } from './Icons.jsx'

const links = [
  { href: '#top', label: 'Home' },
  { href: '#calculator', label: 'Tools' },
  { href: '#about', label: 'About' },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container footer-bar">
        <div className="footer-brand">
          <a className="brand" href="#top">
            <span className="brand-mark">
              <LogoMark />
            </span>
            <span className="brand-name">{site.name}</span>
          </a>
          <p>{site.tagline}</p>
        </div>
        <nav className="footer-nav" aria-label="Footer">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <p className="copyright">
          © {year} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
