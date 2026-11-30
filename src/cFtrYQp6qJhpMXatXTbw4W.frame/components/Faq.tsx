import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'

import { Avatar, formatPhone, WHATSAPP_URL, WhatsAppIcon } from './ui'

export function Faq({ phone }: { phone: string }) {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="scroll-mt-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-6 lg:grid-cols-[1fr_1.5fr] lg:gap-16 lg:py-28">
        <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
          <p className="mb-3 text-sm font-semibold text-brand">FAQ</p>
          <h2 className="text-3xl font-extrabold leading-[1.1] tracking-[-0.03em] text-ink text-balance sm:text-4xl">
            Before you book a call or send a message
          </h2>
          <div className="mt-8 flex gap-4 rounded-2xl border border-line bg-surface p-5 shadow-card">
            <Avatar size={56} />
            <div className="min-w-0">
              <p className="text-sm font-bold text-ink">Hi, I’m Kashif.</p>
              <p className="mt-1 text-sm leading-relaxed text-body">
                These are the questions I hear most. If yours isn’t here, text me at{' '}
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-ink underline underline-offset-2 transition-colors hover:text-brand"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>{formatPhone(phone)}</span>
                </a>{' '}
                — I reply personally.
              </p>
            </div>
          </div>
        </div>

        <div className="min-w-0 divide-y divide-line border-y border-line">
          {FAQS.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={f.q}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="text-base font-bold tracking-tight text-ink sm:text-lg">{f.q}</span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-[transform,background-color,border-color,color] duration-200 ease-out-strong ${
                      isOpen ? 'rotate-45 border-ink bg-ink text-canvas' : 'border-line-strong text-ink'
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-6 pr-12 text-[15px] leading-relaxed text-body">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

const FAQS = [
  {
    q: 'Do I work with you directly or an account manager?',
    a: 'Directly with me. I run your discovery call, write your scope, review the team’s work and send your progress updates. There is no account manager in between — you get my number on day one.',
  },
  {
    q: 'How much does a website, app, or Shopify store cost?',
    a: 'Shopify work starts around $1,500, custom integrations from $1,200, full-stack web apps from $4,500 and mobile apps from $6,000. After a 20-minute call you get a fixed quote with milestones — the price doesn’t move unless the scope does.',
  },
  {
    q: 'Can I call or text you directly before booking?',
    a: 'Yes. Call, text or WhatsApp any time — if I’m in a session I’ll reply within a few hours. Plenty of projects start with a two-line message.',
  },
  {
    q: 'What happens after our project launches?',
    a: 'Every build includes 30 days of post-launch support for bugs and small tweaks. After that, most clients move to a light monthly retainer for updates, monitoring and new features — but it’s optional, and you own all the code.',
  },
]
