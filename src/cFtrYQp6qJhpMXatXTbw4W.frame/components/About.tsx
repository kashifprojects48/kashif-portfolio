import { Code2, Server, Smartphone } from 'lucide-react'

import { Avatar } from './ui'

export function About() {
  return (
    <section id="about" className="scroll-mt-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-28">
        <div className="min-w-0">
          <div className="flex items-center gap-4">
            <Avatar size={96} />
            <div>
              <p className="text-base font-bold text-ink">Kashif Majeed</p>
              <p className="text-sm text-muted">Lead Engineer & Founder</p>
            </div>
          </div>
          <h2 className="mt-8 text-3xl font-extrabold leading-[1.1] tracking-[-0.03em] text-ink text-balance sm:text-4xl lg:text-[44px]">
            One lead point of contact. Backed by a full-stack team.
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-body sm:text-lg">
            <p>
              You talk to me — from the first call to launch day. I scope the work, design the architecture, and
              review every line that ships to your users.
            </p>
            <p>
              Behind me is a small, specialized team: frontend and mobile engineers building your interfaces,
              backend specialists securing your data and APIs, and Shopify developers who know Liquid, checkout,
              and app extensions inside out. You get agency-level capacity with a single accountable lead.
            </p>
          </div>
        </div>

        <ol className="flex min-w-0 flex-col gap-4 lg:pt-4">
          {ROLES.map((r, i) => {
            const lead = i === 0
            return (
              <li
                key={r.title}
                className={`relative flex gap-4 rounded-2xl border p-5 sm:p-6 ${
                  lead ? 'border-navy bg-navy text-white' : 'border-line bg-surface shadow-card'
                } ${i > 0 ? 'lg:ml-10' : ''}`}
              >
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                    lead ? 'bg-white/10 text-amber' : 'bg-brand-soft text-brand'
                  }`}
                >
                  <r.Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className={`text-[11px] font-bold tracking-[0.12em] ${lead ? 'text-amber' : 'text-brand'}`}>
                    {r.title}
                  </p>
                  <p className={`mt-1 text-lg font-bold tracking-tight ${lead ? 'text-white' : 'text-ink'}`}>
                    {r.name}
                  </p>
                  <p className={`mt-1 text-sm ${lead ? 'text-slate-300' : 'text-muted'}`}>{r.scope}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

const ROLES = [
  {
    title: 'LEAD ENGINEER & FOUNDER',
    name: 'Kashif Majeed',
    scope: 'Full-Stack, Shopify & Architecture — your direct point of contact.',
    Icon: Code2,
  },
  {
    title: 'MOBILE & FRONTEND UNIT',
    name: 'Cross-Platform iOS/Android & React UI',
    scope: 'React Native, Flutter, Next.js interfaces and design systems.',
    Icon: Smartphone,
  },
  {
    title: 'BACKEND & SECURITY UNIT',
    name: 'Databases, APIs & Cloud Infrastructure',
    scope: 'PostgreSQL, Node.js services, auth, payments and monitoring.',
    Icon: Server,
  },
]
