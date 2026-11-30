/**
 * Built-in vector Los Santos sunset scene. Used when background video
 * playback is disabled or fails.
 */
function Palm({ x, y, s, flip = false }: { x: number; y: number; s: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} fill="#050403">
      <path d="M-6 0C-4 -120 0 -220 6 -300 8 -220 6 -120 8 0z" />
      {[-150, -120, -95, -60, -30, 0].map((a, i) => (
        <path
          key={i}
          transform={`translate(2 -300) rotate(${a})`}
          d="M0 0C40 -30 110 -20 170 30 120 0 60 -4 0 8z"
        />
      ))}
      {[-170, -140, 140, 165, 195].map((a, i) => (
        <path
          key={`b${i}`}
          transform={`translate(2 -300) rotate(${a})`}
          d="M0 0C40 -26 100 -14 150 34 110 6 56 0 0 8z"
        />
      ))}
    </g>
  )
}

function Tower({ x, w, h, spire = false }: { x: number; w: number; h: number; spire?: boolean }) {
  const rows = Math.floor(h / 22)
  return (
    <g>
      <rect x={x} y={760 - h} width={w} height={h} fill="#0b0805" />
      {spire && <path d={`M${x + w / 2 - 6} ${760 - h} L${x + w / 2} ${760 - h - 70} L${x + w / 2 + 6} ${760 - h}z`} fill="#0b0805" />}
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: Math.floor(w / 16) }).map((__, c) =>
          (r * 7 + c * 13 + x) % 5 < 2 ? (
            <rect key={`${r}-${c}`} x={x + 6 + c * 16} y={760 - h + 10 + r * 22} width="5" height="8" fill="#FFB800" opacity="0.75" />
          ) : null,
        ),
      )}
    </g>
  )
}

export default function SceneFallback() {
  return (
    <svg
      className="absolute inset-0 h-full w-full"
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0a0603" />
          <stop offset="0.35" stopColor="#3a1f05" />
          <stop offset="0.62" stopColor="#c27408" />
          <stop offset="0.8" stopColor="#ffb800" />
          <stop offset="1" stopColor="#ffd45a" />
        </linearGradient>
        <radialGradient id="sun" cx="0.58" cy="0.72" r="0.35">
          <stop offset="0" stopColor="#fff0a0" stopOpacity="0.95" />
          <stop offset="0.4" stopColor="#ffb800" stopOpacity="0.45" />
          <stop offset="1" stopColor="#ffb800" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="road" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1a1208" />
          <stop offset="1" stopColor="#050403" />
        </linearGradient>
      </defs>

      <rect width="1600" height="900" fill="url(#sky)" />
      <rect width="1600" height="900" fill="url(#sun)" />

      {/* clouds */}
      <g fill="#1a0e03" opacity="0.55">
        <ellipse cx="420" cy="170" rx="260" ry="26" />
        <ellipse cx="1050" cy="120" rx="320" ry="22" />
        <ellipse cx="1300" cy="250" rx="240" ry="20" />
      </g>

      {/* distant skyline */}
      <g opacity="0.55">
        {Array.from({ length: 26 }).map((_, i) => (
          <rect key={i} x={i * 64} y={700 - ((i * 53) % 130)} width="46" height={200} fill="#1d1005" />
        ))}
      </g>

      {/* skyscrapers */}
      <Tower x={820} w={80} h={300} />
      <Tower x={910} w={70} h={430} spire />
      <Tower x={990} w={90} h={250} />
      <Tower x={1070} w={110} h={380} />
      <Tower x={760} w={60} h={200} />

      {/* helicopter */}
      <g transform="translate(560 220)" fill="#050403">
        <ellipse cx="0" cy="0" rx="48" ry="17" />
        <rect x="40" y="-5" width="80" height="7" />
        <rect x="108" y="-24" width="6" height="30" />
        <rect x="-70" y="-24" width="150" height="3" />
        <rect x="-30" y="16" width="70" height="3" />
        <circle cx="-18" cy="0" r="3" fill="#ffd000" />
      </g>

      {/* neon sign */}
      <text x="1340" y="540" fontFamily="'Pricedown Bl', 'Teko', sans-serif" fontStyle="italic" fontWeight="700" fontSize="64" fill="none" stroke="#FFD000" strokeWidth="2.5" transform="rotate(-18 1340 540)" style={{ filter: 'drop-shadow(0 0 8px #ffb800)' }}>
        Los Santos
      </text>

      {/* palms */}
      <Palm x={90} y={900} s={1.5} />
      <Palm x={330} y={900} s={0.9} />
      <Palm x={1500} y={900} s={1.6} flip />
      <Palm x={1250} y={900} s={1.0} flip />
      <Palm x={720} y={760} s={0.45} />

      {/* wet road with reflections */}
      <rect y="760" width="1600" height="140" fill="url(#road)" />
      <g fill="#ffb800" opacity="0.22">
        {Array.from({ length: 14 }).map((_, i) => (
          <rect key={i} x={i * 120 + 20} y={775 + (i % 4) * 22} width="70" height="3" />
        ))}
      </g>

      {/* luxury sports car silhouette */}
      <g fill="#060504" stroke="#ffb800" strokeOpacity="0.5" strokeWidth="1.5">
        <path d="M900 760c-6-30 30-50 90-60l130-34c40-10 120-10 170 6 60 18 140 40 170 70 6 6 4 18-4 18z" />
        <path d="M1090 668l50-34c50-6 110-4 150 8l60 26z" fill="#0d0905" />
      </g>
      <circle cx="1030" cy="770" r="34" fill="#030303" stroke="#ffb800" strokeOpacity="0.45" strokeWidth="2" />
      <circle cx="1350" cy="770" r="34" fill="#030303" stroke="#ffb800" strokeOpacity="0.45" strokeWidth="2" />
    </svg>
  )
}
