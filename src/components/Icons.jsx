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
      <path
        d="M11 11.5V10a2.5 2.5 0 0 1 2.5-2.5h5A2.5 2.5 0 0 1 21 10v1.5"
        fill="none"
        stroke="#fff"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <rect x="7.5" y="11.5" width="17" height="12" rx="2.5" fill="#fff" />
      <rect x="13" y="15.5" width="6" height="3.2" rx="1.2" fill="currentColor" />
    </svg>
  )
}

export function IconCalendar({ size = 22 }) {
  return (
    <Svg size={size}>
      <rect x="4" y="5" width="16" height="15" rx="2" {...stroke} />
      <path d="M8 3.5v3M16 3.5v3M4 10h16" {...stroke} />
    </Svg>
  )
}

export function IconAnniversary({ size = 22 }) {
  return (
    <Svg size={size}>
      <rect x="4" y="5" width="16" height="15" rx="2" {...stroke} />
      <path d="M8 3.5v3M16 3.5v3M4 10h16" {...stroke} />
      <path d="M12 13.2l.7 1.5 1.6.2-1.2 1.1.3 1.6L12 16.8l-1.4.8.3-1.6-1.2-1.1 1.6-.2.7-1.5z" {...stroke} />
    </Svg>
  )
}

export function IconChart({ size = 22 }) {
  return (
    <Svg size={size}>
      <path d="M4 18V6M4 18h16" {...stroke} />
      <path d="M8 14l3.5-4 3 2.5L18 7" {...stroke} />
      <path d="M15.5 7H18v2.5" {...stroke} />
    </Svg>
  )
}

export function IconNotice({ size = 22 }) {
  return (
    <Svg size={size}>
      <circle cx="12" cy="12" r="8" {...stroke} />
      <path d="M12 8v4.5l3 1.5" {...stroke} />
    </Svg>
  )
}

export function IconGap({ size = 22 }) {
  return (
    <Svg size={size}>
      <circle cx="6" cy="12" r="2.5" {...stroke} />
      <circle cx="18" cy="7" r="2.5" {...stroke} />
      <circle cx="18" cy="17" r="2.5" {...stroke} />
      <path d="M8.3 11.2l5.2-3.2M8.3 12.8l5.2 3.2" {...stroke} />
    </Svg>
  )
}

export function IconBolt({ size = 22 }) {
  return (
    <Svg size={size}>
      <path d="M13 3L6 13h5l-1 8 7-10h-5l1-8z" {...stroke} />
    </Svg>
  )
}

export function IconPhone({ size = 22 }) {
  return (
    <Svg size={size}>
      <rect x="7" y="3.5" width="10" height="17" rx="2.5" {...stroke} />
      <path d="M11 17.5h2" {...stroke} />
    </Svg>
  )
}

export function IconShield({ size = 22 }) {
  return (
    <Svg size={size}>
      <path d="M12 3.5l7 3v5.2c0 4.2-2.8 7.2-7 8.8-4.2-1.6-7-4.6-7-8.8V6.5l7-3z" {...stroke} />
    </Svg>
  )
}

export function IconGlobe({ size = 22 }) {
  return (
    <Svg size={size}>
      <circle cx="12" cy="12" r="8" {...stroke} />
      <path d="M4 12h16M12 4c2.4 2.6 2.4 13.4 0 16M12 4c-2.4 2.6-2.4 13.4 0 16" {...stroke} />
    </Svg>
  )
}

export function IconInfo({ size = 16 }) {
  return (
    <Svg size={size}>
      <circle cx="12" cy="12" r="8" {...stroke} />
      <path d="M12 10.5V16M12 7.5h.01" {...stroke} />
    </Svg>
  )
}

export function IconArrow({ size = 18 }) {
  return (
    <Svg size={size}>
      <path d="M5 12h12M13 7l5 5-5 5" {...stroke} />
    </Svg>
  )
}
