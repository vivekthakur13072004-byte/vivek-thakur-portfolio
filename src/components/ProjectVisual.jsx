// Stylized "app window" mockup standing in for a real product screenshot,
// since none were supplied. Reads as an actual dashboard/application UI
// (window chrome, sidebar, KPI cards, charts) rather than an abstract
// gradient graphic — kept in a restrained slate/blue palette to match the
// site's professional theme.

const accentMap = {
  violet: '#1d4ed8',
  cyan: '#2563eb',
  magenta: '#475569',
}

const WIN_BG = '#ffffff'
const WIN_BORDER = '#e2e6ee'
const CHROME_BG = '#f3f5f9'
const TRACK = '#eef1f6'
const TEXT_MUTED = '#98a2b3'

function WindowChrome({ label }) {
  return (
    <g>
      <rect width="640" height="360" rx="14" fill={WIN_BG} stroke={WIN_BORDER} />
      <path d="M0 14 A14 14 0 0 1 14 0 H626 A14 14 0 0 1 640 14 V44 H0 Z" fill={CHROME_BG} />
      <circle cx="24" cy="22" r="5" fill="#e2e6ee" />
      <circle cx="42" cy="22" r="5" fill="#e2e6ee" />
      <circle cx="60" cy="22" r="5" fill="#e2e6ee" />
      <rect x="86" y="15" width="160" height="14" rx="7" fill="#e2e6ee" />
      <text x="20" y="26" fontFamily="monospace" />
      {label && (
        <text x="86" y="26" fontFamily="Inter, sans-serif" fontSize="10" fill={TEXT_MUTED}>
          {label}
        </text>
      )}
    </g>
  )
}

export default function ProjectVisual({ accent = 'violet', pattern = 'bi', title }) {
  const a = accentMap[accent] || accentMap.violet

  return (
    <svg viewBox="0 0 640 360" className="h-full w-full" role="img" aria-label={`${title} preview graphic`}>
      <WindowChrome />

      {pattern === 'bi' && (
        <g transform="translate(0,44)">
          {/* KPI cards */}
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={24 + i * 202} y="20" width="182" height="64" rx="10" fill={TRACK} />
              <rect x={40 + i * 202} y="34" width="70" height="8" rx="4" fill={TEXT_MUTED} opacity="0.5" />
              <rect x={40 + i * 202} y="50" width="46" height="16" rx="4" fill={a} opacity={0.85 - i * 0.15} />
            </g>
          ))}
          {/* bar chart */}
          <rect x="24" y="104" width="370" height="192" rx="10" fill={TRACK} />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => {
            const h = 30 + ((i * 23) % 110)
            return (
              <rect
                key={i}
                x={48 + i * 48}
                y={276 - h}
                width="26"
                height={h}
                rx="4"
                fill={a}
                opacity={0.5 + (i % 3) * 0.15}
              />
            )
          })}
          {/* donut */}
          <rect x="410" y="104" width="206" height="192" rx="10" fill={TRACK} />
          <circle cx="513" cy="176" r="46" fill="none" stroke="#e2e6ee" strokeWidth="16" />
          <circle
            cx="513"
            cy="176"
            r="46"
            fill="none"
            stroke={a}
            strokeWidth="16"
            strokeDasharray="180 400"
            strokeLinecap="round"
            transform="rotate(-90 513 176)"
          />
          <rect x="432" y="238" width="162" height="8" rx="4" fill={TEXT_MUTED} opacity="0.4" />
          <rect x="432" y="252" width="110" height="8" rx="4" fill={TEXT_MUTED} opacity="0.4" />
        </g>
      )}

      {pattern === 'analysis' && (
        <g transform="translate(0,44)">
          <rect x="24" y="20" width="592" height="140" rx="10" fill={TRACK} />
          <path
            d="M48 130 L120 90 L192 112 L264 60 L336 96 L408 46 L480 78 L552 40"
            stroke={a}
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {[48, 120, 192, 264, 336, 408, 480, 552].map((x, i) => (
            <circle key={x} cx={x} cy={[130, 90, 112, 60, 96, 46, 78, 40][i]} r="4" fill={a} />
          ))}
          <rect x="24" y="176" width="592" height="120" rx="10" fill={TRACK} />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => {
            const h = 20 + ((i * 17) % 80)
            return (
              <rect
                key={i}
                x={44 + i * 56}
                y={276 - h}
                width="30"
                height={h}
                rx="4"
                fill={a}
                opacity={0.4 + (i % 4) * 0.15}
              />
            )
          })}
        </g>
      )}

      {pattern === 'classify' && (
        <g transform="translate(0,44)">
          <rect x="24" y="20" width="592" height="60" rx="10" fill={TRACK} />
          <rect x="44" y="40" width="360" height="10" rx="5" fill={TEXT_MUTED} opacity="0.45" />
          <rect x="44" y="58" width="220" height="8" rx="4" fill={TEXT_MUTED} opacity="0.3" />
          <rect x="500" y="36" width="92" height="24" rx="12" fill={a} opacity="0.15" />
          <text x="546" y="52" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="600" fill={a}>
            Positive
          </text>

          {[
            ['Positive', 0.82, 1],
            ['Neutral', 0.5, 0.6],
            ['Negative', 0.28, 0.35],
          ].map(([label, w, op], i) => (
            <g key={label} transform={`translate(24, ${100 + i * 66})`}>
              <rect width="592" height="50" rx="10" fill={TRACK} />
              <text x="16" y="30" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="600" fill="#475467">
                {label}
              </text>
              <rect x="140" y="18" width="420" height="14" rx="7" fill="#e2e6ee" />
              <rect x="140" y="18" width={420 * w} height="14" rx="7" fill={a} opacity={op} />
            </g>
          ))}
        </g>
      )}

      {pattern === 'chat' && (
        <g transform="translate(0,44)">
          <rect x="24" y="20" width="146" height="276" rx="10" fill={TRACK} />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x="40" y={40 + i * 36} width="114" height="20" rx="6" fill="#e2e6ee" opacity={i === 1 ? 1 : 0.6} />
          ))}
          <rect x="188" y="20" width="428" height="276" rx="10" fill={TRACK} />
          <g>
            <rect x="208" y="44" width="220" height="34" rx="14" fill="#ffffff" stroke="#e2e6ee" />
            <rect x="208" y="92" width="300" height="34" rx="14" fill={a} opacity="0.9" />
            <rect x="208" y="140" width="180" height="34" rx="14" fill="#ffffff" stroke="#e2e6ee" />
            <rect x="316" y="188" width="300" height="34" rx="14" fill={a} opacity="0.9" />
            <rect x="208" y="236" width="240" height="34" rx="14" fill="#ffffff" stroke="#e2e6ee" />
          </g>
          <rect x="208" y="284" width="386" height="4" rx="2" fill="#e2e6ee" />
        </g>
      )}

      {pattern === 'verify' && (
        <g transform="translate(0,44)">
          <rect x="24" y="20" width="592" height="276" rx="10" fill={TRACK} />
          <g transform="translate(320,158)">
            <path
              d="M0 -90 L74 -58 L74 16 C74 74 33 106 0 122 C-33 106 -74 74 -74 16 L-74 -58 Z"
              fill={a}
              opacity="0.12"
              stroke={a}
              strokeWidth="2.5"
            />
            <path d="M-32 0 L-8 28 L40 -36" stroke={a} strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <rect x="60" y="52" width="180" height="10" rx="5" fill={TEXT_MUTED} opacity="0.4" />
          <rect x="60" y="70" width="130" height="8" rx="4" fill={TEXT_MUTED} opacity="0.3" />
          <rect x="400" y="52" width="180" height="10" rx="5" fill={TEXT_MUTED} opacity="0.4" />
          <rect x="450" y="70" width="130" height="8" rx="4" fill={TEXT_MUTED} opacity="0.3" />
          <rect x="120" y="248" width="400" height="10" rx="5" fill="#e2e6ee" />
          <text x="320" y="270" textAnchor="middle" fontFamily="monospace" fontSize="9" fill={TEXT_MUTED}>
            SHA-256 · verified
          </text>
        </g>
      )}
    </svg>
  )
}
