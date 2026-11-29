import { SectionHeading } from './ui'

export function Process() {
  return (
    <section id="process" className="scroll-mt-20 border-t border-line bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:py-28">
        <SectionHeading
          eyebrow="Process"
          title="How we work"
          intro="The same four steps on every project, so you always know what happens next."
        />

        <ol className="relative mt-14 grid gap-10 lg:grid-cols-4 lg:gap-8">
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative flex gap-5 lg:flex-col lg:gap-0">
              {/* connector: vertical on mobile, horizontal on desktop */}
              {i < STEPS.length - 1 && (
                <>
                  <span
                    aria-hidden
                    className="absolute left-6 top-14 h-[calc(100%-1rem)] border-l-2 border-dashed border-amber lg:hidden"
                  />
                  <span
                    aria-hidden
                    className="absolute left-16 right-[-2rem] top-6 hidden border-t-2 border-dashed border-amber lg:block"
                  />
                </>
              )}
              <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-surface text-base font-extrabold text-ink">
                {i + 1}
              </span>
              <div className="min-w-0 lg:mt-6 lg:pr-4">
                <h3 className="text-lg font-bold tracking-tight text-ink">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-body">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-16 grid gap-8 rounded-2xl bg-navy p-7 sm:p-10 lg:grid-cols-[1.2fr_2fr] lg:items-center">
          <p className="text-2xl font-bold leading-snug tracking-tight text-white text-balance sm:text-[28px]">
            Fixed scope. Transparent pricing. Direct access to Kashif & the team.
          </p>
          <dl className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {BANNER_STATS.map((b) => (
              <div key={b.label} className="border-l border-white/15 pl-5">
                <dt className="text-sm text-slate-400">{b.label}</dt>
                <dd className="mt-1 text-2xl font-extrabold tracking-tight text-white">{b.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

const STEPS = [
  {
    title: 'Clarity First',
    body: 'Free 20-min call or quick chat. Clear scope and honest timeline in 24–48h.',
  },
  {
    title: 'Architecture & Design',
    body: 'Wireframes and system plan before heavy coding begins.',
  },
  {
    title: 'Transparent Team Build',
    body: 'Live staging links and regular progress updates every 2–3 days.',
  },
  {
    title: 'Launch & Support',
    body: 'Smooth deployment plus 30 days of post-launch support. No ghosting.',
  },
]

const BANNER_STATS = [
  { value: '20 min', label: 'Free discovery call' },
  { value: '2–6 wks', label: 'Typical build' },
  { value: '30 days', label: 'Post-launch support' },
]
