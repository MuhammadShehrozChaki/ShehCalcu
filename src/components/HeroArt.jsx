export function HeroArt() {
  return (
    <svg
      className="hero-art"
      viewBox="0 0 640 500"
      role="img"
      aria-label="Illustration of a briefcase, a calendar, and a document titled Your Experience Matters"
    >
      <defs>
        <filter id="art-shadow" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="16" stdDeviation="14" floodColor="#24305f" floodOpacity="0.16" />
        </filter>
        <linearGradient id="doc-head" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6a5cff" />
          <stop offset="1" stopColor="#5346f0" />
        </linearGradient>
      </defs>

      <ellipse className="art-blob" cx="360" cy="250" rx="230" ry="168" />
      <ellipse className="art-blob art-blob-soft" cx="450" cy="180" rx="120" ry="90" />

      <g filter="url(#art-shadow)">
        <g transform="translate(48 168)">
          <path d="M58 18h44a12 12 0 0 1 12 12v10H46V30A12 12 0 0 1 58 18z" fill="#2a334f" />
          <rect x="18" y="36" width="196" height="138" rx="18" fill="#1c2744" />
          <rect x="18" y="78" width="196" height="28" fill="#151d36" />
          <rect x="98" y="84" width="36" height="16" rx="5" fill="#d9c7a2" />
          <rect x="36" y="124" width="70" height="28" rx="8" fill="#2c3a62" />
        </g>

        <g transform="translate(214 196)">
          <rect width="188" height="176" rx="18" fill="#ffffff" />
          <rect width="188" height="42" rx="18" fill="url(#doc-head)" />
          <rect y="24" width="188" height="18" fill="url(#doc-head)" />
          <circle cx="28" cy="20" r="5" fill="#ffffff" opacity="0.85" />
          <circle cx="46" cy="20" r="5" fill="#ffffff" opacity="0.55" />
          <rect x="22" y="64" width="22" height="16" rx="4" fill="#ecefff" />
          <rect x="54" y="64" width="22" height="16" rx="4" fill="#ecefff" />
          <rect x="86" y="64" width="22" height="16" rx="4" fill="#5346f0" />
          <rect x="118" y="64" width="22" height="16" rx="4" fill="#ecefff" />
          <rect x="150" y="64" width="16" height="16" rx="4" fill="#ecefff" />
          <rect x="22" y="92" width="22" height="16" rx="4" fill="#ecefff" />
          <rect x="54" y="92" width="22" height="16" rx="4" fill="#5346f0" opacity="0.35" />
          <rect x="86" y="92" width="22" height="16" rx="4" fill="#ecefff" />
          <rect x="118" y="92" width="22" height="16" rx="4" fill="#ecefff" />
          <rect x="150" y="92" width="16" height="16" rx="4" fill="#ecefff" />
          <rect x="22" y="120" width="22" height="16" rx="4" fill="#ecefff" />
          <rect x="54" y="120" width="22" height="16" rx="4" fill="#ecefff" />
          <rect x="86" y="120" width="22" height="16" rx="4" fill="#ecefff" />
          <rect x="118" y="120" width="22" height="16" rx="4" fill="#12a36a" opacity="0.8" />
        </g>

        <g transform="translate(372 78) rotate(5)">
          <rect width="176" height="214" rx="16" fill="#ffffff" />
          <text x="18" y="40" fill="#5346f0" fontSize="12" fontWeight="700" fontFamily="Segoe UI, system-ui, sans-serif">
            Your Experience
          </text>
          <text x="18" y="58" fill="#1c2438" fontSize="15" fontWeight="800" fontFamily="Segoe UI, system-ui, sans-serif">
            Matters
          </text>
          <rect x="18" y="80" width="120" height="8" rx="4" fill="#e7eaf3" />
          <rect x="18" y="98" width="136" height="8" rx="4" fill="#e7eaf3" />
          <rect x="18" y="116" width="100" height="8" rx="4" fill="#e7eaf3" />
          <rect x="18" y="144" width="78" height="28" rx="8" fill="#eefbf3" />
          <path d="M34 158l6 6 12-13" fill="none" stroke="#12a36a" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="148" cy="36" r="16" fill="#e9f9ef" />
          <path d="M140 36.5l5 5 10-11" fill="none" stroke="#12a36a" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>

      <g transform="translate(530 250)" aria-hidden="true">
        <path d="M28 70c0-18 10-28 10-44 8 10 18 14 18 30 8-6 12-18 12-28 10 12 16 26 16 42 0 22-16 36-38 36S10 92 10 70c4 2 10 2 18 0z" fill="#3db87a" />
        <rect x="24" y="100" width="28" height="22" rx="6" fill="#d7b48a" />
        <rect x="20" y="118" width="36" height="10" rx="4" fill="#c49a6c" />
      </g>

      <g transform="translate(500 360)" aria-hidden="true">
        <rect x="0" y="28" width="16" height="36" rx="4" fill="#8ea2ff" />
        <rect x="24" y="14" width="16" height="50" rx="4" fill="#5346f0" />
        <rect x="48" y="0" width="16" height="64" rx="4" fill="#12a36a" />
      </g>
    </svg>
  )
}
