import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

import { StackDiagram } from './StackDiagram'
import { BOOKING_URL, Stars, WHATSAPP_URL, btn, formatPhone, phoneHref, WhatsAppIcon, scrollToSection } from './ui'

type Props = { available: boolean; rating: string; phone: string; email: string }

export function Hero({ available, rating, phone, email }: Props) {
  const reduce = useReducedMotion()
  const rise = (i: number) => ({
    initial: reduce ? false : { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.28, delay: 0.04 + i * 0.05, ease: [0.23, 1, 0.32, 1] as const },
  })

  return (
    <section id="home" className="relative scroll-mt-20 overflow-hidden">
      <div
        aria-hidden
        className="bg-arch-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-12 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-10 lg:pb-24 lg:pt-20">
        <div className="min-w-0">
          <motion.div {...rise(0)}>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-semibold text-ink shadow-card sm:text-[13px]">
              <span className="relative flex h-2 w-2">
                {available && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-live opacity-60 motion-reduce:hidden" />
                )}
                <span className={`relative inline-flex h-2 w-2 rounded-full ${available ? 'bg-live' : 'bg-amber'}`} />
              </span>
              {available ? 'Available for new web, app & Shopify builds' : 'Booking new builds from next month'}
            </span>
          </motion.div>

          <motion.h1
            {...rise(1)}
            className="isolate mt-6 text-[40px] font-extrabold leading-[1.02] tracking-[-0.04em] text-ink text-balance sm:text-6xl lg:text-[68px]"
          >
            Full-stack web, apps & Shopify stores{' '}
            <span className="relative whitespace-nowrap">
              <span
                aria-hidden
                className="absolute inset-x-[-0.08em] bottom-[0.08em] -z-10 h-[0.34em] rounded-sm bg-amber/45"
              />
              built to scale.
            </span>
          </motion.h1>

          <motion.p
            {...rise(2)}
            className="mt-6 max-w-xl font-sans text-base font-normal leading-relaxed tracking-normal text-body antialiased sm:text-lg"
          >
            I’m Kashif Majeed. Together with my specialized engineering team, I design, build, and launch fast
            websites, mobile apps, and high-converting e-commerce stores—on schedule and without agency bloat.
          </motion.p>

          <motion.div {...rise(3)} className="mt-8 flex flex-wrap items-center gap-3">
            <a href={BOOKING_URL} onClick={(e) => { e.preventDefault(); scrollToSection('contact') }} className={btn.primary}>
              Book a 20-min Call <ArrowUpRight className="h-4 w-4" />
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={btn.outline}>
              <WhatsAppIcon className="h-4 w-4 shrink-0" /> Text / WhatsApp Me
            </a>
            <a href="#work" onClick={(e) => { e.preventDefault(); scrollToSection('work') }} className={btn.ghost}>
              View Our Work
            </a>
          </motion.div>

          <motion.div {...rise(4)} className="mt-8 space-y-3 border-t border-line pt-6">
            <p className="text-sm text-body">
              Prefer direct contact? Call or text{' '}
              <a href={phoneHref(phone)} className="font-semibold text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink">
                {formatPhone(phone)}
              </a>{' '}
              or email{' '}
              <a href={`mailto:${email}`} className="font-semibold text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink">
                {email}
              </a>
            </p>
            <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-body">
              <Stars />
              <span>
                <strong className="font-bold text-ink">{rating} out of 5</strong> from verified web, app & Shopify
                deployments
              </span>
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: 0.12, ease: [0.23, 1, 0.32, 1] }}
          className="mx-auto w-full max-w-[560px] min-w-0"
        >
          <StackDiagram />
        </motion.div>
      </div>
    </section>
  )
}
