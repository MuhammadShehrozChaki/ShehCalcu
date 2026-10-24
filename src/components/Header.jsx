import { useEffect, useId, useRef, useState } from 'react'
import { site } from '../content/site.js'
import { IconClose, IconMenu, LogoMark } from './Icons.jsx'
import { ThemeToggle } from './ThemeToggle.jsx'

const links = [
  { href: '#top', label: 'Home', current: true },
  { href: '#about', label: 'About' },
  { href: '#faq', label: 'FAQ' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  const toggleRef = useRef(null)
  const firstLinkRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined

    firstLinkRef.current?.focus()

    function onKeyDown(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  function closeMenu() {
    setOpen(false)
  }

  return (
    <header className="site-header" id="top">
      <div className="container header-bar">
        <a className="brand" href="#top" onClick={closeMenu}>
          <span className="brand-mark">
            <LogoMark />
          </span>
          <span className="brand-text">
            <span className="brand-name">{site.name}</span>
            <span className="brand-tagline">{site.tagline}</span>
          </span>
        </a>

        <nav
          id={menuId}
          className={open ? 'site-nav is-open' : 'site-nav'}
          aria-label="Primary"
        >
          {links.map((link, index) => (
            <a
              key={link.href}
              ref={index === 0 ? firstLinkRef : undefined}
              href={link.href}
              aria-current={link.current ? 'page' : undefined}
              onClick={closeMenu}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <ThemeToggle />
          <button
            ref={toggleRef}
            type="button"
            className="icon-button nav-toggle"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <IconClose /> : <IconMenu />}
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>
    </header>
  )
}
