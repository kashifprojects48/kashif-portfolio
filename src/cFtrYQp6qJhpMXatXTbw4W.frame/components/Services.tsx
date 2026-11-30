import { ArrowUpRight } from 'lucide-react'

import { BOOKING_URL, SectionHeading, WHATSAPP_URL, WhatsAppIcon, scrollToSection } from './ui'

export function Services() {
  return (
    <section id="services" className="scroll-mt-20 border-t border-line bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:py-28">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Services"
            title="What we build"
            intro="Four things, done properly. Every engagement is fixed-scope with a clear starting price — no hourly surprises."
          />
        </div>

        <div className="mt-12 grid gap-5 pb-4 sm:grid-cols-2 xl:grid-cols-4">
          {SERVICES.map((s) => (
            <article
              key={s.title}
              className="flex flex-col rounded-2xl border border-line bg-canvas p-6"
            >
              <div className="flex h-28 items-center justify-center rounded-xl border border-line bg-surface">
                {s.art}
              </div>
              <span className="mt-6 self-start rounded-full bg-brand-soft px-2.5 py-1 text-xs font-semibold text-brand">
                {s.tag}
              </span>
              <h3 className="mt-3 text-xl font-bold tracking-tight text-ink">{s.title}</h3>
              <p className="mb-6 mt-2 text-[15px] leading-relaxed text-body">{s.body}</p>
              <div className="mt-auto flex items-baseline justify-between gap-3 border-t border-line pt-5">
                <span className="text-xs text-muted">Starting at</span>
                <span className="text-lg font-extrabold tracking-tight text-ink">{s.price}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-6 rounded-2xl bg-navy p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-2xl text-xl font-semibold leading-snug tracking-tight text-white sm:text-2xl">
            Not sure what you need?{' '}
            <span className="text-slate-300">
              Book a free 20-minute call or send a quick text. We’ll give you an honest plan within 24 hours.
            </span>
          </p>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a
              href={BOOKING_URL}
              onClick={(e) => { e.preventDefault(); scrollToSection('contact') }}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-brand-strong"
            >
              Book a free call <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:border-white"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" /> Send a text
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

const SERVICES = [
  {
    title: 'Full-Stack Web Apps',
    body: 'Custom SaaS platforms, dashboards, and high-speed web applications built with React and Next.js.',
    tag: 'Startups & SaaS',
    price: '$4,500',
    art: (
      <svg viewBox="0 0 120 72" className="h-20 w-32 text-ink" aria-hidden>
        <rect x="8" y="6" width="104" height="60" rx="5" {...stroke} />
        <path d="M8 16h104" {...stroke} />
        <circle cx="15" cy="11" r="1.5" fill="currentColor" />
        <circle cx="21" cy="11" r="1.5" fill="currentColor" />
        <path d="M22 56V40M36 56V30M50 56V44M64 56V26" {...stroke} />
        <path d="M76 52l8-10 8 4 12-16" {...stroke} stroke="#F59E0B" />
      </svg>
    ),
  },
  {
    title: 'Mobile App Development',
    body: 'Smooth, responsive iOS and Android mobile applications from UI design to App Store launch.',
    tag: 'iOS & Android',
    price: '$6,000',
    art: (
      <svg viewBox="0 0 120 72" className="h-20 w-32 text-ink" aria-hidden>
        <rect x="42" y="4" width="36" height="64" rx="7" {...stroke} />
        <path d="M54 9h12" {...stroke} />
        <rect x="48" y="16" width="24" height="16" rx="3" {...stroke} />
        <path d="M48 39h24M48 45h16" {...stroke} />
        <rect x="48" y="52" width="24" height="8" rx="4" {...stroke} stroke="#F59E0B" />
        <path d="M24 30c-6 6-6 14 0 20M96 30c6 6 6 14 0 20" {...stroke} stroke="#94A3B8" />
      </svg>
    ),
  },
  {
    title: 'Shopify & E-Commerce',
    body: 'Custom Shopify stores, theme redesigns, speed optimization, and custom checkout/banner apps that boost sales.',
    tag: 'D2C & Brands',
    price: '$1,500',
    art: (
      <svg viewBox="0 0 120 72" className="h-20 w-32 text-ink" aria-hidden>
        <path d="M38 24h44l-4 42H42z" {...stroke} />
        <path d="M50 30v-10a10 10 0 0 1 20 0v10" {...stroke} />
        <path d="M84 12l16 0 0 16-14 14-16-16z" {...stroke} stroke="#F59E0B" />
        <circle cx="94" cy="18" r="2" fill="#F59E0B" />
        <path d="M50 46h20" {...stroke} />
      </svg>
    ),
  },
  {
    title: 'Custom APIs & Integrations',
    body: 'Payment gateways, CRM syncing, AI assistants, and reliable backend systems that run 24/7.',
    tag: 'Automation & Scale',
    price: '$1,200',
    art: (
      <svg viewBox="0 0 120 72" className="h-20 w-32 text-ink" aria-hidden>
        <rect x="48" y="26" width="24" height="20" rx="4" {...stroke} stroke="#F59E0B" />
        <circle cx="16" cy="16" r="7" {...stroke} />
        <circle cx="16" cy="56" r="7" {...stroke} />
        <circle cx="104" cy="16" r="7" {...stroke} />
        <circle cx="104" cy="56" r="7" {...stroke} />
        <path d="M23 19l25 12M23 53l25-12M97 19L72 31M97 53L72 41" {...stroke} strokeDasharray="3 3" />
      </svg>
    ),
  },
]
