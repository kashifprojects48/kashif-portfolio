import { SectionHeading, Stars } from './ui'

export function Reviews() {
  return (
    <section id="reviews" className="relative scroll-mt-20 overflow-hidden bg-navy">
      <Globe />
      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:py-28">
        <SectionHeading
          dark
          eyebrow="Client reviews"
          title="Trusted by founders and store owners worldwide."
          intro="From solo Shopify merchants to funded SaaS teams across the US, UK, UAE and Australia."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {REVIEWS.map((r) => (
            <figure
              key={r.name}
              className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-7"
            >
              <Stars />
              <blockquote className="mb-8 mt-5 text-[15px] leading-relaxed text-slate-200">“{r.quote}”</blockquote>
              <figcaption className="mt-auto flex items-center gap-3 border-t border-white/10 pt-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-sm font-bold text-white">
                  {r.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-bold text-white">{r.name}</span>
                  <span className="block text-xs text-slate-400">{r.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-white/10 pt-10 lg:grid-cols-4">
          {COUNTERS.map((c) => (
            <div key={c.label} className="min-w-0">
              <dd className="text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl">{c.count}</dd>
              <dt className="mt-1 text-sm text-slate-400">{c.label}</dt>
              <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-amber" style={{ width: `${c.share}%` }} />
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function Globe() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 600 600"
      className="pointer-events-none absolute -right-40 -top-24 h-[640px] w-[640px] opacity-[0.18] sm:-right-24 lg:right-0"
      fill="none"
      stroke="#94A3B8"
      strokeWidth="1"
    >
      <circle cx="300" cy="300" r="260" />
      {[60, 130, 200].map((rx) => (
        <ellipse key={rx} cx="300" cy="300" rx={rx} ry="260" />
      ))}
      {[-180, -90, 0, 90, 180].map((dy) => {
        const y = 300 + dy
        const half = Math.sqrt(260 * 260 - dy * dy)
        return <ellipse key={dy} cx="300" cy={y} rx={half} ry={half * 0.12} />
      })}
      <path d="M150 210 Q 300 90 430 240" stroke="#F59E0B" strokeDasharray="4 6" />
      <path d="M190 400 Q 330 300 470 380" stroke="#F59E0B" strokeDasharray="4 6" />
      {[
        [150, 210],
        [430, 240],
        [190, 400],
        [470, 380],
        [300, 160],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill="#F59E0B" stroke="none" />
      ))}
    </svg>
  )
}

const REVIEWS = [
  {
    quote:
      'Kashif rebuilt our Shopify theme in five weeks and our mobile conversion jumped almost 40%. He answered every message himself — it never felt like dealing with an agency.',
    name: 'Sarah Whitfield',
    role: 'Shopify Store Owner · Skincare D2C',
  },
  {
    quote:
      'We came in with a messy MVP and a deadline. The team re-architected the backend, shipped the dashboard on time and handed over docs our in-house devs actually use.',
    name: 'Daniel Okafor',
    role: 'SaaS Founder · Logistics platform',
  },
  {
    quote:
      'Staging links every few days meant zero surprises. Our iOS and Android apps launched the same week, and the 30-day support caught two edge cases before users did.',
    name: 'Layla Haddad',
    role: 'Product Lead · Community app',
  },
]

const COUNTERS = [
  { count: '22', label: 'Shopify & E-Commerce', share: 44 },
  { count: '14', label: 'Full-Stack Web Apps', share: 28 },
  { count: '8', label: 'Mobile Applications', share: 16 },
  { count: '6', label: 'Custom Integrations', share: 12 },
]
