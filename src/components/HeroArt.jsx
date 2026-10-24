export function HeroArt() {
  return (
    <svg
      className="hero-art"
      viewBox="0 0 640 500"
      role="img"
      aria-label="Illustration of a laptop, calendar, clock, and plant for career planning tools"
    >
      <defs>
        <filter id="art-shadow" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="16" stdDeviation="14" floodColor="#24305f" floodOpacity="0.14" />
        </filter>
        <linearGradient id="screen-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8b7cff" />
          <stop offset="1" stopColor="#5346f0" />
        </linearGradient>
      </defs>

      <ellipse className="art-blob" cx="340" cy="260" rx="240" ry="170" />
      <ellipse className="art-blob art-blob-soft" cx="430" cy="170" rx="130" ry="95" />

      <g filter="url(#art-shadow)">
        <g transform="translate(120 150)">
          <rect x="18" y="18" width="280" height="180" rx="18" fill="#1c2744" />
          <rect x="34" y="34" width="248" height="138" rx="10" fill="url(#screen-grad)" />
          <rect x="50" y="52" width="90" height="10" rx="5" fill="#ffffff" opacity="0.9" />
          <rect x="50" y="74" width="140" height="8" rx="4" fill="#ffffff" opacity="0.55" />
          <rect x="50" y="96" width="120" height="8" rx="4" fill="#ffffff" opacity="0.4" />
          <rect x="50" y="124" width="70" height="28" rx="8" fill="#ffffff" opacity="0.95" />
          <rect x="0" y="200" width="316" height="18" rx="6" fill="#2a334f" />
          <rect x="90" y="218" width="136" height="10" rx="4" fill="#151d36" />
        </g>

        <g transform="translate(360 210)">
          <rect width="150" height="150" rx="18" fill="#ffffff" />
          <rect width="150" height="36" rx="18" fill="#5346f0" />
          <rect y="20" width="150" height="16" fill="#5346f0" />
          <circle cx="28" cy="18" r="4" fill="#fff" opacity="0.9" />
          <circle cx="44" cy="18" r="4" fill="#fff" opacity="0.55" />
          <rect x="18" y="54" width="22" height="16" rx="4" fill="#ecefff" />
          <rect x="48" y="54" width="22" height="16" rx="4" fill="#ecefff" />
          <rect x="78" y="54" width="22" height="16" rx="4" fill="#5346f0" />
          <rect x="108" y="54" width="22" height="16" rx="4" fill="#ecefff" />
          <rect x="18" y="80" width="22" height="16" rx="4" fill="#ecefff" />
          <rect x="48" y="80" width="22" height="16" rx="4" fill="#12a36a" opacity="0.85" />
          <rect x="78" y="80" width="22" height="16" rx="4" fill="#ecefff" />
          <rect x="108" y="80" width="22" height="16" rx="4" fill="#ecefff" />
          <rect x="18" y="106" width="22" height="16" rx="4" fill="#ecefff" />
          <rect x="48" y="106" width="22" height="16" rx="4" fill="#ecefff" />
          <rect x="78" y="106" width="22" height="16" rx="4" fill="#ecefff" />
        </g>

        <g transform="translate(430 90)">
          <circle cx="48" cy="48" r="42" fill="#ffffff" />
          <circle cx="48" cy="48" r="34" fill="none" stroke="#ecefff" strokeWidth="6" />
          <circle cx="48" cy="48" r="34" fill="none" stroke="#5346f0" strokeWidth="6" strokeDasharray="70 160" strokeLinecap="round" />
          <path d="M48 28v22l14 8" fill="none" stroke="#1c2438" strokeWidth="3" strokeLinecap="round" />
        </g>
      </g>

      <g transform="translate(80 300)" aria-hidden="true">
        <path
          d="M28 70c0-18 10-28 10-44 8 10 18 14 18 30 8-6 12-18 12-28 10 12 16 26 16 42 0 22-16 36-38 36S10 92 10 70c4 2 10 2 18 0z"
          fill="#3db87a"
        />
        <rect x="24" y="100" width="28" height="22" rx="6" fill="#d7b48a" />
        <rect x="20" y="118" width="36" height="10" rx="4" fill="#c49a6c" />
      </g>
    </svg>
  )
}
