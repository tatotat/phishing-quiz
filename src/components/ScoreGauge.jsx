import React, { useEffect, useState } from 'react'

const LEVELS = [
  { min: 0,  max: 3,  label: 'High Risk',  color: '#dc3545', textColor: '#991b1b' },
  { min: 4,  max: 5,  label: 'At Risk',    color: '#ea580c', textColor: '#9a3412' },
  { min: 6,  max: 7,  label: 'Cautious',   color: '#d97706', textColor: '#92400e' },
  { min: 8,  max: 9,  label: 'Aware',      color: '#059669', textColor: '#065f46' },
  { min: 10, max: 10, label: 'Expert',     color: '#0c4a6e', textColor: '#0c4a6e' },
]

export function getLevel(score) {
  return LEVELS.find((l) => score >= l.min && score <= l.max) || LEVELS[0]
}

export default function ScoreGauge({ score, total }) {
  const [animated, setAnimated] = useState(0)
  const level = getLevel(score)
  const pct = score / total

  useEffect(() => {
    const t = setTimeout(() => setAnimated(pct), 200)
    return () => clearTimeout(t)
  }, [pct])

  const R = 78, CX = 100, CY = 100
  // Clamp to 0.9999 to avoid the degenerate 180° arc at score=10/10
  const clampedPct = Math.min(animated, 0.9999)
  const sweep = Math.PI * clampedPct

  // Arc end point: angle = PI - sweep measured from +x axis (standard math coords)
  // x = CX + R·cos(PI - sweep)
  // y = CY - R·sin(PI - sweep)   ← SVG y is inverted, so minus
  const arcEndX = CX + R * Math.cos(Math.PI - sweep)
  const arcEndY = CY - R * Math.sin(Math.PI - sweep)
  // Our gauge is a semicircle — the filled arc never exceeds 180° of the full
  // circle, so largeArc must ALWAYS be 0. Using 1 for >50% takes the long route
  // around the circle, creating the oversized ring visible in the screenshot.
  const largeArc = 0

  // Needle: same angle as arc end (uses clamped sweep so it stays on the track)
  const needleLen = 62
  const nx = CX + needleLen * Math.cos(Math.PI - sweep)
  const ny = CY - needleLen * Math.sin(Math.PI - sweep)

  return (
    <div className="flex flex-col items-center gap-3">
      <svg viewBox="0 0 200 115" className="w-60 h-36" style={{ overflow: 'visible' }}>
        <defs>
          <linearGradient id="gaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor="#dc3545" />
            <stop offset="35%"  stopColor="#ea580c" />
            <stop offset="60%"  stopColor="#d97706" />
            <stop offset="82%"  stopColor="#059669" />
            <stop offset="100%" stopColor="#0c4a6e" />
          </linearGradient>
        </defs>

        {/* Track */}
        <path
          d={`M ${CX - R} ${CY} A ${R} ${R} 0 0 1 ${CX + R} ${CY}`}
          fill="none" stroke="rgba(12,74,110,0.12)" strokeWidth="13" strokeLinecap="round"
        />

        {/* Filled arc */}
        {animated > 0.005 && (
          <path
            d={`M ${CX - R} ${CY} A ${R} ${R} 0 ${largeArc} 1 ${arcEndX} ${arcEndY}`}
            fill="none" stroke="url(#gaugeGrad)" strokeWidth="13" strokeLinecap="round"
            style={{ transition: 'all 1.1s cubic-bezier(0.34,1.56,0.64,1)' }}
          />
        )}

        {/* Tick marks */}
        {[0, 0.25, 0.5, 0.75, 1].map((t) => {
          const a = Math.PI - t * Math.PI
          return (
            <line key={t}
              x1={CX + 66 * Math.cos(a)} y1={CY - 66 * Math.sin(a)}
              x2={CX + 77 * Math.cos(a)} y2={CY - 77 * Math.sin(a)}
              stroke="rgba(12,74,110,0.2)" strokeWidth="1.5"
            />
          )
        })}

        {/* Needle */}
        <line
          x1={CX} y1={CY} x2={nx} y2={ny}
          stroke="#091525" strokeWidth="2.5" strokeLinecap="round"
          style={{ transition: 'all 1.1s cubic-bezier(0.34,1.56,0.64,1)' }}
        />
        <circle cx={CX} cy={CY} r="5" fill="#091525" />

        {/* Score */}
        <text x={CX} y={CY + 24} textAnchor="middle"
          fill="#091525" fontSize="22" fontWeight="800" fontFamily="Inter,sans-serif">
          {score}/{total}
        </text>
      </svg>

      <div
        className="px-6 py-2 rounded-full text-sm font-bold"
        style={{
          background: `${level.color}18`,
          border: `1px solid ${level.color}55`,
          color: level.textColor,
        }}
      >
        {level.label}
      </div>
    </div>
  )
}
