import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'

import { Avatar, BOOKING_URL, SECTIONS, WHATSAPP_URL, WhatsAppIcon, scrollToSection } from './ui'

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-canvas/85 backdrop-blur-md">
      {/* right padding reserves the corner for the fixed theme toggle */}
      <div className="pr-[100px]">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 pl-5 pr-2 sm:pl-6">
        <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home') }} className="flex min-w-0 items-center gap-3">
          <Avatar size={40} />
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-[15px] font-bold tracking-tight text-ink">Kashif Majeed</span>
            <span className="block truncate text-xs text-muted">Full-Stack & Shopify Lead · Team Lead</span>
          </span>
        </a>

        <nav className="hidden items-center xl:flex" aria-label="Primary">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={(e) => {
                e.preventDefault()
                scrollToSection(s.id)
              }}
              className="whitespace-nowrap rounded-full px-2 py-2 text-[13px] font-medium text-body transition-colors duration-150 hover:text-ink"
            >
              {s.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 whitespace-nowrap rounded-full border border-line-strong bg-surface px-4 py-2 text-sm font-semibold text-ink transition-colors duration-150 hover:border-ink sm:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            Text / WhatsApp
          </a>
          <a
            href={BOOKING_URL}
            onClick={(e) => { e.preventDefault(); scrollToSection('contact') }}
            className="hidden items-center gap-1 whitespace-nowrap rounded-full bg-brand px-4 py-2 min-[420px]:inline-flex text-sm font-semibold text-white transition-colors duration-150 hover:bg-brand-strong"
          >
            Book a Call <ArrowUpRight className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-ink xl:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="border-t border-line bg-surface xl:hidden"
            aria-label="Mobile"
          >
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-1 px-5 py-4 sm:grid-cols-4 sm:px-6">
              {SECTIONS.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  onClick={() => {
                    scrollToSection(s.id)
                    setOpen(false)
                  }}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-body hover:bg-canvas hover:text-ink"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
