import React, { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import {
  ArrowUp,
  Briefcase,
  CalendarDays,
  HelpCircle,
  Home,
  Layers,
  Mail,
  Route,
  Star,
  Users,
} from 'lucide-react'

import { BOOKING_URL, SECTIONS, WHATSAPP_URL, WhatsAppIcon, scrollToSection } from './ui'

export function Docks() {
  const [active, setActive] = useActiveSection()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  if (!mounted) return null

  // Portalled to <body> so no transformed or scrolling ancestor can re-anchor the fixed docks.
  return createPortal(
    <>
      {/* Bottom section dock */}
      <nav
        aria-label="Quick jump"
        className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-1/2 z-50 w-max max-w-[calc(100vw-1.5rem)] -translate-x-1/2"
      >
        <div className="flex items-center gap-0.5 overflow-x-auto rounded-full border border-line bg-surface/95 p-1 shadow-float backdrop-blur-md [scrollbar-width:none] sm:overflow-visible sm:p-1.5 [&::-webkit-scrollbar]:hidden">
          {SECTIONS.map((s) => {
            const Icon = ICONS[s.id]
            const isActive = active === s.id
            return (
              <a
                key={s.id}
                href={`#${s.id}`}
                aria-label={s.label}
                aria-current={isActive ? 'true' : undefined}
                onClick={(e) => {
                  e.preventDefault()
                  setActive(s.id)
                  scrollToSection(s.id)
                }}
                className={`group relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-150 active:scale-95 [touch-action:manipulation] ${
                  isActive ? 'text-ink' : 'text-muted hover:bg-canvas hover:text-ink'
                }`}
              >
                <Icon className="h-[18px] w-[18px]" />
                {isActive && (
                  <motion.span
                    layoutId="dock-dot"
                    transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                    className="absolute bottom-1 h-1.5 w-1.5 rounded-full bg-brand"
                  />
                )}
                <span className="pointer-events-none absolute -top-9 hidden whitespace-nowrap rounded-md bg-ink px-2 py-1 text-[11px] font-semibold text-canvas opacity-0 transition-opacity duration-150 group-hover:opacity-100 sm:block">
                  {s.label}
                </span>
              </a>
            )
          })}
          <span aria-hidden className="mx-1 h-6 w-px shrink-0 bg-line" />
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-brand px-3 text-sm font-semibold text-white transition-all duration-150 active:scale-95 hover:bg-brand-strong [touch-action:manipulation] sm:px-4"
            aria-label="Call or chat on WhatsApp"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0 text-white fill-white" color="#ffffff" />
            <span className="hidden sm:inline">Call / Chat</span>
          </a>
        </div>
      </nav>

      {/* Right quick-contact widget */}
      <div className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-1 rounded-full border border-line bg-surface/95 p-1.5 shadow-float backdrop-blur-md min-[1440px]:flex">
        <QuickAction href={BOOKING_URL} label="Book a Call" primary>
          <CalendarDays className="h-[18px] w-[18px]" />
        </QuickAction>
        <QuickAction href={WHATSAPP_URL} label="Text / WhatsApp" target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon className="h-[18px] w-[18px] shrink-0" />
        </QuickAction>
        <QuickAction
          href="#home"
          label="Back to top"
          onClick={(e) => {
            e.preventDefault()
            setActive('home')
            scrollToSection('home')
          }}
        >
          <ArrowUp className="h-[18px] w-[18px]" />
        </QuickAction>
      </div>
    </>,
    document.body,
  )
}

function QuickAction({
  href,
  label,
  primary,
  target,
  rel,
  onClick,
  children,
}: {
  href: string
  label: string
  primary?: boolean
  target?: string
  rel?: string
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void
  children: React.ReactNode
}) {
  return (
    <a
      href={href}
      target={target}
      rel={rel}
      onClick={onClick}
      aria-label={label}
      className={`group relative flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-150 active:scale-95 [touch-action:manipulation] ${
        primary ? 'bg-brand text-white hover:bg-brand-strong' : 'text-ink hover:bg-canvas'
      }`}
    >
      {children}
      <span className="pointer-events-none absolute right-12 whitespace-nowrap rounded-md bg-ink px-2 py-1 text-[11px] font-semibold text-canvas opacity-0 transition-opacity duration-150 group-hover:opacity-100">
        {label}
      </span>
    </a>
  )
}

function useActiveSection(): [string, (id: string) => void] {
  const [active, setActive] = useState<string>('home')
  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[]
    if (!els.length || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-20% 0px -60% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return [active, setActive]
}

const ICONS: Record<string, typeof Home> = {
  home: Home,
  about: Users,
  services: Layers,
  work: Briefcase,
  process: Route,
  reviews: Star,
  faq: HelpCircle,
  contact: Mail,
}
