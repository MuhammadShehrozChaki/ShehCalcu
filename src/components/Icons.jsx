function Svg({ size = 24, children }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  )
}

const stroke = {
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export function IconMenu({ size = 22 }) {
  return (
    <Svg size={size}>
      <path d="M4 7h16M4 12h16M4 17h16" {...stroke} />
    </Svg>
  )
}

export function IconClose({ size = 22 }) {
  return (
    <Svg size={size}>
      <path d="M6 6l12 12M18 6L6 18" {...stroke} />
    </Svg>
  )
}

export function IconSun({ size = 20 }) {
  return (
    <Svg size={size}>
      <circle cx="12" cy="12" r="4" {...stroke} />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" {...stroke} />
    </Svg>
  )
}

export function IconMoon({ size = 20 }) {
  return (
    <Svg size={size}>
      <path d="M20 14.5A8 8 0 1 1 9.5 4 6.5 6.5 0 0 0 20 14.5z" {...stroke} />
    </Svg>
  )
}

export function IconPlus({ size = 18 }) {
  return (
    <Svg size={size}>
      <path d="M12 5v14M5 12h14" {...stroke} />
    </Svg>
  )
}

export function IconTrash({ size = 18 }) {
  return (
    <Svg size={size}>
      <path d="M4.5 7h15M9 7V5.2A1.2 1.2 0 0 1 10.2 4h3.6A1.2 1.2 0 0 1 15 5.2V7M7 7l.7 12.1A1.5 1.5 0 0 0 9.2 20.5h5.6a1.5 1.5 0 0 0 1.5-1.4L17 7" {...stroke} />
      <path d="M10 11v5.5M14 11v5.5" {...stroke} />
    </Svg>
  )
}

export function IconRefresh({ size = 18 }) {
  return (
    <Svg size={size}>
      <path d="M20 12a8 8 0 1 1-2.2-5.5" {...stroke} />
      <path d="M20 4.5V9h-4.5" {...stroke} />
    </Svg>
  )
}

export function IconCalculator({ size = 18 }) {
  return (
    <Svg size={size}>
      <rect x="5" y="3" width="14" height="18" rx="2" {...stroke} />
      <path d="M8 7h8" {...stroke} />
      <path d="M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01" {...stroke} strokeWidth="2.4" />
    </Svg>
  )
}

export function IconCheck({ size = 16 }) {
  return (
    <Svg size={size}>
      <path d="M5 12.5l4.2 4.2L19 7.5" {...stroke} />
    </Svg>
  )
}

export function IconCopy({ size = 16 }) {
  return (
    <Svg size={size}>
      <rect x="8" y="8" width="11" height="12" rx="2" {...stroke} />
      <path d="M5 15V5.5A1.5 1.5 0 0 1 6.5 4H15" {...stroke} />
    </Svg>
  )
}

export function IconTrophy({ size = 22 }) {
  return (
    <Svg size={size}>
      <path d="M8 4h8v3a4 4 0 0 1-8 0V4z" {...stroke} />
      <path d="M8 6H5.5A2.5 2.5 0 0 0 8 10.5M16 6h2.5A2.5 2.5 0 0 1 16 10.5" {...stroke} />
      <path d="M12 11v3M9 20h6M10 16.5h4L15 20H9l1-3.5z" {...stroke} />
    </Svg>
  )
}

export function IconClipboard({ size = 20 }) {
  return (
    <Svg size={size}>
      <rect x="6" y="4.5" width="12" height="16" rx="2" {...stroke} />
      <path d="M9 4.5h6V6a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1V4.5z" {...stroke} />
      <path d="M9 11h6M9 14.5h4" {...stroke} />
    </Svg>
  )
}

export function IconChevron({ size = 18 }) {
  return (
    <Svg size={size}>
      <path d="M9 5l6 7-6 7" {...stroke} />
    </Svg>
  )
}

export function IconSpark({ size = 16 }) {
  return (
    <Svg size={size}>
      <path d="M12 2.5l1.4 6.1L19.5 10l-6.1 1.4L12 17.5l-1.4-6.1L4.5 10l6.1-1.4L12 2.5z" {...stroke} />
    </Svg>
  )
}

export function IconGear({ size = 22 }) {
  return (
    <Svg size={size}>
      <circle cx="12" cy="12" r="3" {...stroke} />
      <path d="M12 3.5v2M12 18.5v2M3.5 12h2M18.5 12h2M5.8 5.8l1.4 1.4M16.8 16.8l1.4 1.4M18.2 5.8l-1.4 1.4M7.2 16.8l-1.4 1.4" {...stroke} />
    </Svg>
  )
}

export function IconStar({ size = 20 }) {
  return (
    <Svg size={size}>
      <path d="M12 3.5l2.2 4.6 5 .7-3.6 3.5.9 5.1L12 15.8 7.5 17.4l.9-5.1L4.8 8.8l5-.7L12 3.5z" {...stroke} />
    </Svg>
  )
}

export function IconHelp({ size = 20 }) {
  return (
    <Svg size={size}>
      <circle cx="12" cy="12" r="8.5" {...stroke} />
      <path d="M9.2 9.2a2.8 2.8 0 1 1 3.6 2.7c-.7.3-1.3.9-1.3 1.7V14" {...stroke} />
      <path d="M12 17h.01" {...stroke} strokeWidth="2.4" />
    </Svg>
  )
}

export function LogoMark({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <rect width="32" height="32" rx="9" fill="currentColor" />
      <rect x="7" y="6.5" width="18" height="6" rx="2" fill="#fff" />
      <circle cx="11" cy="17.5" r="1.5" fill="#fff" />
      <circle cx="16" cy="17.5" r="1.5" fill="#fff" />
      <circle cx="21" cy="17.5" r="1.5" fill="#fff" />
      <circle cx="11" cy="23" r="1.5" fill="#fff" />
      <circle cx="16" cy="23" r="1.5" fill="#fff" />
      <circle cx="21" cy="23" r="1.5" fill="#fff" />
    </svg>
  )
}
