import { useEffect, useState } from 'react'
import { IconMoon, IconSun } from './Icons.jsx'

// Key kept from the old ExpCalc name so returning visitors keep their theme.
const STORAGE_KEY = 'expcalc-theme'

function currentTheme() {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

export function ThemeToggle() {
  const [theme, setTheme] = useState(currentTheme)

  useEffect(() => {
    const color = theme === 'dark' ? '#0c1020' : '#f7f5ff'
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', color)
  }, [theme])

  function toggle() {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Preference storage can fail in private mode. The theme still applies.
    }
  }

  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      className="icon-button theme-toggle"
      onClick={toggle}
      aria-pressed={isDark}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
    >
      {isDark ? <IconMoon /> : <IconSun />}
    </button>
  )
}
