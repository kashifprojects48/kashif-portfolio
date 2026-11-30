import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ExternalLink, X } from 'lucide-react'

import { supabase, type PortfolioProject } from '../../lib/supabase'
import { SectionHeading } from './ui'

export function Work({
  onStartSimilar,
}: {
  onStartSimilar?: (projectType: string, projectTitle: string) => void
}) {
  const [projects, setProjects] = useState<PortfolioProject[]>(FALLBACK_PROJECTS)
  const [selected, setSelected] = useState<PortfolioProject | null>(null)

  useEffect(() => {
    if (!supabase) return
    let active = true
    supabase
      .from('portfolio_projects')
      .select('id, slug, kind, title, summary, challenge, solution, result, result_label, tags, image_url, image_alt, live_url, sort_order')
      .eq('is_published', true)
      .order('sort_order', { ascending: true })
      .then(({ data, error }) => {
        if (!active || error || !data || data.length === 0) return
        setProjects(data as PortfolioProject[])
      })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (!selected) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selected])

  return (
    <section id="work" className="scroll-mt-20">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:py-28">
        <SectionHeading
          eyebrow="Selected work"
          title="Recent builds, and what they changed for the business."
        />

        <div className="mt-12 flex flex-col gap-6">
          {projects.map((p) => (
            <article
              key={p.slug || p.title}
              className="group grid overflow-hidden rounded-3xl border border-line bg-surface shadow-card md:grid-cols-[1.15fr_1fr]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-canvas md:aspect-auto md:min-h-[380px]">
                <img
                  src={p.image_url}
                  alt={p.image_alt}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 ease-out-strong group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex min-w-0 flex-col p-6 sm:p-8 lg:p-10">
                <p className="text-sm font-semibold text-muted">{p.kind}</p>
                <h3 className="mt-2 text-2xl font-extrabold leading-tight tracking-[-0.02em] text-ink sm:text-[28px]">
                  {p.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-body">{p.summary}</p>

                <div className="mt-6 flex items-baseline gap-3 border-l-2 border-amber pl-4">
                  <span className="text-3xl font-extrabold tracking-[-0.03em] text-ink">{p.result}</span>
                  <span className="text-sm text-muted">{p.result_label}</span>
                </div>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <li key={t} className="rounded-md bg-canvas px-2.5 py-1 font-mono text-xs font-medium text-body ring-1 ring-line">
                      {t}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => setSelected(p)}
                  className="mt-8 inline-flex items-center gap-2 self-start whitespace-nowrap rounded-full bg-ink px-5 py-3 text-sm font-semibold text-canvas transition-colors duration-150 hover:bg-ink-soft md:mt-auto"
                >
                  View Live / Case Study <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selected && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                onClick={() => setSelected(null)}
                className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm sm:p-6"
              >
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="case-study-title"
                  initial={{ opacity: 0, scale: 0.97, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97, y: 10 }}
                  transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-line bg-surface p-6 shadow-float sm:p-8 z-[70]"
                >
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label="Close case study"
                    className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-line bg-canvas text-ink transition-colors hover:border-ink"
                  >
                    <X className="h-4 w-4" />
                  </button>

                  <p className="pr-10 text-xs font-bold uppercase tracking-[0.12em] text-brand">{selected.kind}</p>
                  <h3 id="case-study-title" className="mt-2 pr-10 text-2xl font-extrabold leading-tight tracking-tight text-ink sm:text-3xl">
                    {selected.title}
                  </h3>

                  <div className="mt-5 overflow-hidden rounded-2xl border border-line bg-canvas">
                    <img
                      src={selected.image_url}
                      alt={selected.image_alt}
                      className="aspect-[16/9] w-full object-cover"
                    />
                  </div>

                  <div className="mt-6 flex items-baseline gap-3 rounded-2xl border border-line bg-canvas p-4">
                    <span className="text-3xl font-extrabold tracking-tight text-ink">{selected.result}</span>
                    <span className="text-sm font-medium text-muted">{selected.result_label}</span>
                  </div>

                  <div className="mt-6 space-y-4">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-[0.1em] text-muted">The Challenge</h4>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-body">{selected.challenge}</p>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-[0.1em] text-muted">What We Built</h4>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-body">{selected.solution}</p>
                    </div>
                  </div>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {selected.tags.map((t) => (
                      <li key={t} className="rounded-md bg-canvas px-2.5 py-1 font-mono text-xs font-medium text-body ring-1 ring-line">
                        {t}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-line pt-6">
                    <button
                      type="button"
                      onClick={() => {
                        const type = inferProjectType(selected)
                        const title = selected.title
                        setSelected(null)
                        onStartSimilar?.(type, title)
                      }}
                      className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-strong"
                    >
                      Start a similar project <ArrowRight className="h-4 w-4" />
                    </button>
                    {selected.live_url && (
                      <a
                        href={selected.live_url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink"
                      >
                        Visit Live <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  )
}

function inferProjectType(project: PortfolioProject): string {
  const haystack = `${project.kind} ${project.tags.join(' ')}`.toLowerCase()
  if (haystack.includes('mobile')) return 'Mobile App'
  if (haystack.includes('shopify')) return 'Shopify'
  return 'Web'
}

const FALLBACK_PROJECTS: PortfolioProject[] = [
  {
    id: 'fallback-1',
    slug: 'shopify-skincare-redesign',
    kind: 'E-Commerce · Shopify Store Redesign',
    title: 'A skincare brand’s storefront, rebuilt for speed and checkout.',
    summary:
      'Full theme redesign on Shopify 2.0 with a custom product builder, bundled offers and a trimmed checkout path. Page loads dropped under 1.5s on mobile.',
    challenge:
      'The legacy theme relied on heavy third-party apps that slowed mobile LCP past 4.8s and caused high cart abandonment before checkout.',
    solution:
      'Rebuilt the storefront on Online Store 2.0 with native Liquid sections, an integrated routine bundle builder, deferred media loading, and streamlined slide-out cart upsells.',
    result: '+38%',
    result_label: 'conversion rate in 60 days',
    tags: ['Shopify', 'E-Commerce', 'UI/UX'],
    image_url: 'https://cdn.magicpatterns.com/patterns/generated-images/7cd7b73c-e09b-4306-9188-d4e54e09a2db.jpg',
    image_alt: 'Amber serum bottles on a stone plinth — product photography from the redesigned store',
    live_url: null,
    sort_order: 1,
  },
  {
    id: 'fallback-2',
    slug: 'cross-platform-community-app',
    kind: 'Cross-Platform Mobile & Community App',
    title: 'A members’ community app for iOS, Android and web from one codebase.',
    summary:
      'React Native app with a shared Next.js web client: profiles, feeds, events and in-app messaging, backed by a real-time Supabase API.',
    challenge:
      'The founder needed synchronized iOS, Android, and desktop web experiences on a tight launch window without maintaining three separate codebases.',
    solution:
      'Architected a shared TypeScript core powering React Native mobile apps and Next.js web, backed by Supabase Auth, Postgres RLS, and Realtime subscriptions.',
    result: '12k',
    result_label: 'active members in launch quarter',
    tags: ['Mobile App', 'React', 'Full-Stack'],
    image_url: 'https://cdn.magicpatterns.com/patterns/generated-images/a426eab3-c37c-46bc-ab57-b8626885d7dc.jpg',
    image_alt: 'Two phones showing the community app feed',
    live_url: null,
    sort_order: 2,
  },
  {
    id: 'fallback-3',
    slug: 'shopify-upsell-analytics-app',
    kind: 'Custom Shopify Conversion App & Dashboard',
    title: 'An embedded Shopify app for upsell banners, with a merchant analytics dashboard.',
    summary:
      'Node.js and Prisma app using checkout UI extensions and theme app blocks, with a dashboard that tracks every banner’s revenue impact.',
    challenge:
      'Existing upsell plugins lacked checkout extensibility support and gave merchants no clear attribution on which banner placements actually generated profit.',
    solution:
      'Built an embedded Remix/Node.js Shopify App using App Bridge, Theme App Extensions, Checkout UI Extensions, and webhook-driven attribution stored in PostgreSQL.',
    result: '$410k',
    result_label: 'attributed upsell revenue',
    tags: ['Shopify App', 'Node.js', 'Prisma'],
    image_url: 'https://cdn.magicpatterns.com/patterns/generated-images/a71f27bc-2c4b-4c82-a3ac-d9bc3856aeaa.jpg',
    image_alt: 'Laptop showing the merchant analytics dashboard',
    live_url: null,
    sort_order: 3,
  },
]
