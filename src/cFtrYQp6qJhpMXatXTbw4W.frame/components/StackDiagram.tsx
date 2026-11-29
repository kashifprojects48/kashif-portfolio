import React from 'react'
import { Code2, ShoppingBag, Smartphone, Zap } from 'lucide-react'

const CX = 330
const HW = 130
const HH = 65
const T = 16
const W = 560
const H = 520

export function StackDiagram() {
  return (
    <div className="relative w-full" style={{ aspectRatio: `${W} / ${H}` }}>
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" role="img" aria-label="Three-layer architecture: frontend and mobile UI on top of a Shopify commerce engine on top of a full-stack API and cloud backend">
        {/* connectors between layers */}
        {[0, 1].map((i) => {
          const a = LAYERS[i].cy
          const b = LAYERS[i + 1].cy
          return (
            <g key={i} stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="4 5">
              <line x1={CX - HW} y1={a + T} x2={CX - HW} y2={b} />
              <line x1={CX + HW} y1={a + T} x2={CX + HW} y2={b} />
            </g>
          )
        })}

        {[...LAYERS].reverse().map((l) => (
          <g key={l.key}>
            <polygon
              points={`${CX - HW},${l.cy} ${CX},${l.cy + HH} ${CX},${l.cy + HH + T} ${CX - HW},${l.cy + T}`}
              fill={l.left}
            />
            <polygon
              points={`${CX},${l.cy + HH} ${CX + HW},${l.cy} ${CX + HW},${l.cy + T} ${CX},${l.cy + HH + T}`}
              fill={l.right}
            />
            <g transform={`matrix(1 0.5 -1 0.5 ${CX} ${l.cy - HH})`}>
              <rect width="130" height="130" fill={l.top} stroke={l.stroke} strokeWidth="1" />
              {l.detail}
            </g>
          </g>
        ))}

        {/* leader lines from labels */}
        {LAYERS.map((l) => (
          <g key={`lead-${l.key}`}>
            <line x1="170" y1={l.cy} x2={CX - HW - 4} y2={l.cy} stroke="#94A3B8" strokeWidth="1" strokeDasharray="2 3" />
            <circle cx={CX - HW} cy={l.cy} r="3.5" fill="var(--color-surface)" stroke="var(--color-ink)" strokeWidth="1.5" />
          </g>
        ))}
      </svg>

      {LAYERS.map((l) => (
        <div
          key={`label-${l.key}`}
          className="absolute left-0 w-[30%] -translate-y-1/2"
          style={{ top: `${(l.cy / H) * 100}%` }}
        >
          <p className="text-[10px] font-semibold text-muted sm:text-xs">{l.kicker}</p>
          <p className="text-[11px] font-bold leading-snug text-ink sm:text-sm">{l.label}</p>
        </div>
      ))}

      {PILLS.map(({ label, Icon, pos }) => (
        <span
          key={label}
          className="absolute inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-surface px-2.5 py-1 text-[10px] font-semibold text-ink shadow-float sm:px-3 sm:py-1.5 sm:text-xs"
          style={pos}
        >
          <Icon className="h-3 w-3 text-brand sm:h-3.5 sm:w-3.5" />
          {label}
        </span>
      ))}
    </div>
  )
}

const LAYERS = [
  {
    key: 'ui',
    cy: 115,
    kicker: 'Layer 1',
    label: 'Frontend & Mobile App UI',
    top: 'var(--color-d-ui-top)',
    stroke: '#2563EB',
    left: 'var(--color-d-ui-left)',
    right: 'var(--color-d-ui-right)',
    detail: (
      <g>
        <rect x="14" y="14" width="62" height="48" rx="4" fill="var(--color-d-ui-panel)" stroke="#60A5FA" />
        <rect x="14" y="14" width="62" height="9" rx="4" fill="var(--color-d-ui-tint)" />
        <rect x="20" y="30" width="30" height="5" rx="2" fill="var(--color-ink)" />
        <rect x="20" y="40" width="44" height="3" rx="1.5" fill="var(--color-d-ui-bar)" />
        <rect x="20" y="47" width="36" height="3" rx="1.5" fill="var(--color-d-ui-bar)" />
        <rect x="86" y="14" width="30" height="56" rx="6" fill="var(--color-d-ui-panel)" stroke="#60A5FA" />
        <rect x="91" y="22" width="20" height="14" rx="2" fill="var(--color-d-ui-tint)" />
        <rect x="91" y="40" width="20" height="3" rx="1.5" fill="var(--color-d-ui-bar)" />
        <rect x="91" y="58" width="20" height="6" rx="3" fill="#2563EB" />
        <rect x="14" y="80" width="102" height="10" rx="5" fill="#2563EB" />
        <rect x="14" y="98" width="70" height="4" rx="2" fill="#93C5FD" />
        <rect x="14" y="108" width="50" height="4" rx="2" fill="#93C5FD" />
      </g>
    ),
  },
  {
    key: 'shop',
    cy: 255,
    kicker: 'Layer 2',
    label: 'Shopify & E-Commerce Engine',
    top: 'var(--color-d-shop-top)',
    stroke: 'var(--color-d-shop-stroke)',
    left: 'var(--color-d-shop-left)',
    right: 'var(--color-d-shop-right)',
    detail: (
      <g>
        {Array.from({ length: 9 }).map((_, i) => (
          <rect
            key={i}
            x={14 + (i % 3) * 36}
            y={14 + Math.floor(i / 3) * 36}
            width="30"
            height="30"
            rx="4"
            fill={i === 4 ? '#F59E0B' : 'var(--color-d-tile)'}
            stroke={i === 4 ? '#D97706' : 'var(--color-d-shop-stroke)'}
          />
        ))}
      </g>
    ),
  },
  {
    key: 'api',
    cy: 395,
    kicker: 'Layer 3',
    label: 'Full-Stack API & Cloud Backend',
    top: 'var(--color-d-api-top)',
    stroke: 'var(--color-d-api-row-stroke)',
    left: 'var(--color-d-api-left)',
    right: 'var(--color-d-api-right)',
    detail: (
      <g>
        {Array.from({ length: 5 }).map((_, i) => (
          <g key={i}>
            <rect x="14" y={14 + i * 21} width="102" height="14" rx="3" fill="var(--color-d-api-row)" stroke="var(--color-d-api-row-stroke)" />
            <circle cx="23" cy={21 + i * 21} r="2.5" fill={i === 2 ? '#F59E0B' : '#22C55E'} />
            <rect x="32" y={19.5 + i * 21} width={40 + (i % 3) * 14} height="3" rx="1.5" fill="#475569" />
          </g>
        ))}
      </g>
    ),
  },
]

const PILLS: { label: string; Icon: typeof Code2; pos: React.CSSProperties }[] = [
  { label: 'React & Next.js', Icon: Code2, pos: { top: '1%', right: '4%' } },
  { label: 'iOS & Android Apps', Icon: Smartphone, pos: { top: '33%', right: '0%' } },
  { label: 'Shopify Plus & Custom Checkout', Icon: ShoppingBag, pos: { top: '61%', right: '0%' } },
  { label: 'Fast & Scalable APIs', Icon: Zap, pos: { bottom: '0%', left: '4%' } },
]
