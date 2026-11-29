export function Metrics({ rating }: { rating: string }) {
  const stats = [
    { value: `${rating} ★`, label: 'Average client rating' },
    { value: '50+', label: 'Web, App & Shopify launches' },
    { value: '100%', label: 'On-time milestone delivery' },
    { value: 'Dedicated Team', label: 'Full-stack, mobile & UI specialists' },
  ]

  return (
    <section aria-label="Results and stack" className="relative mx-auto max-w-7xl px-5 sm:px-6">
      <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-line bg-surface shadow-card lg:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`flex flex-col gap-1.5 p-5 sm:p-7 ${i % 2 === 1 ? 'border-l border-line' : ''} ${
              i >= 2 ? 'border-t border-line lg:border-t-0' : ''
            } ${i === 2 ? 'lg:border-l' : ''}`}
          >
            <p
              className={`font-extrabold tracking-[-0.03em] text-ink ${
                s.value.length > 6 ? 'text-xl sm:text-[26px] sm:leading-[40px]' : 'text-3xl sm:text-[40px] sm:leading-none'
              }`}
            >
              {s.value.includes('★') ? (
                <>
                  {s.value.replace(' ★', '')} <span className="text-amber">★</span>
                </>
              ) : (
                s.value
              )}
            </p>
            <p className="text-sm text-muted">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
        <p className="shrink-0 text-xs font-bold tracking-[0.14em] text-ink">THE STACK</p>
        <span aria-hidden className="hidden h-px w-8 bg-line-strong sm:block" />
        <ul className="flex flex-wrap gap-2">
          {STACK.map((t) => (
            <li
              key={t}
              className="rounded-full border border-line bg-surface px-3 py-1.5 text-[13px] font-medium text-body"
            >
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const STACK = [
  'Next.js',
  'React',
  'React Native / Flutter',
  'Shopify & Liquid',
  'Node.js',
  'TypeScript',
  'Supabase / PostgreSQL',
  'Tailwind CSS',
  'Stripe',
]
