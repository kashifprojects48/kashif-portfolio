import React from 'react'
import { Star } from 'lucide-react'

/** Circular photo placeholder for Kashif — swap the initials for a real portrait `src` later. */
export function Avatar({ size = 40, src, ring = true }: { size?: number; src?: string; ring?: boolean }) {
  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-navy text-white ${
        ring ? 'ring-2 ring-surface outline outline-1 outline-line' : ''
      }`}
      style={{ width: size, height: size }}
    >
      {src ? (
        <img src={src} alt="Kashif Majeed" className="h-full w-full object-cover" />
      ) : (
        <span className="font-bold tracking-tight" style={{ fontSize: size * 0.36 }}>
          KM
        </span>
      )}
    </span>
  )
}

export function Stars({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`${className} fill-amber text-amber`} />
      ))}
    </span>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  dark = false,
}: {
  eyebrow?: string
  title: React.ReactNode
  intro?: string
  align?: 'left' | 'center'
  dark?: boolean
}) {
  return (
    <div className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      {eyebrow && (
        <p className={`mb-3 text-sm font-semibold ${dark ? 'text-amber' : 'text-brand'}`}>{eyebrow}</p>
      )}
      <h2
        className={`text-3xl font-extrabold leading-[1.1] tracking-[-0.03em] text-balance sm:text-4xl lg:text-[44px] ${
          dark ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${dark ? 'text-slate-300' : 'text-body'}`}>
          {intro}
        </p>
      )}
    </div>
  )
}

export const btn = {
  primary:
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white shadow-[0_6px_16px_-6px_rgb(37_99_235/0.6)] transition-[background-color,transform] duration-150 ease-out-strong hover:bg-brand-strong active:scale-[0.97]',
  outline:
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-line-strong bg-surface px-5 py-3 text-sm font-semibold text-ink transition-[border-color,background-color,transform] duration-150 ease-out-strong hover:border-ink active:scale-[0.97]',
  ghost:
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-3 text-sm font-semibold text-ink underline decoration-line-strong decoration-2 underline-offset-[6px] transition-[text-decoration-color,transform] duration-150 ease-out-strong hover:decoration-amber active:scale-[0.97]',
}

export const SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About & Team' },
  { id: 'services', label: 'Services' },
  { id: 'work', label: 'Work' },
  { id: 'process', label: 'Process' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
] as const

export const BOOKING_URL = '#contact'

const rawWhatsApp = import.meta.env.VITE_WHATSAPP_NUMBER?.replace(/\D/g, '') ?? ''
export const WHATSAPP_URL = rawWhatsApp ? `https://wa.me/${rawWhatsApp}` : '#contact'

export function phoneHref(phone: string): string {
  return phone.includes('X') ? '#contact' : `tel:${phone}`
}
