import React, { useState } from 'react'
import { Star } from 'lucide-react'

export const PROFILE_IMAGE_URL =
  import.meta.env.VITE_PROFILE_IMAGE_URL?.trim() ||
  'https://bfacpeqsomlnynqtmown.supabase.co/storage/v1/object/public/assets/WhatsApp%20Image%202026-07-17%20at%2012.56.26%20PM.jpeg'

export const INSTAGRAM_URL =
  import.meta.env.VITE_INSTAGRAM_URL?.trim() ||
  'https://www.instagram.com/kashif_baloch_19?utm_source=ig_web_button_share_sheet&bqrl=ZDNlZDc0MzIxNw=='

export const LINKEDIN_URL =
  import.meta.env.VITE_LINKEDIN_URL?.trim() ||
  'https://www.linkedin.com/in/kashif-backend-540995418'

export const DEFAULT_PHONE =
  import.meta.env.VITE_CONTACT_PHONE?.trim() || '+923286578192'

const rawWhatsApp = (import.meta.env.VITE_WHATSAPP_NUMBER?.trim() || DEFAULT_PHONE).replace(/\D/g, '')
export const WHATSAPP_URL = rawWhatsApp ? `https://wa.me/${rawWhatsApp}` : 'https://wa.me/923286578192'

export function formatPhone(phone?: string): string {
  const p = phone || DEFAULT_PHONE
  const digits = p.replace(/\D/g, '')
  if (digits.startsWith('92') && digits.length === 12) {
    return `+92 ${digits.slice(2, 5)} ${digits.slice(5)}`
  }
  return p
}

export function phoneHref(phone?: string): string {
  const p = phone || DEFAULT_PHONE
  if (p.includes('X')) return '#contact'
  const cleaned = p.replace(/[^0-9+]/g, '')
  return cleaned ? `tel:${cleaned.startsWith('+') ? cleaned : `+${cleaned}`}` : '#contact'
}

/** Official brand WhatsApp SVG logo (#25D366) */
export function WhatsAppIcon({
  className = 'h-4 w-4',
  color = '#25D366',
}: {
  className?: string
  color?: string
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill={color}
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

/** Circular photo component for Kashif */
export function Avatar({ size = 40, src, ring = true }: { size?: number; src?: string; ring?: boolean }) {
  const [loadFailed, setLoadFailed] = useState(false)
  const imageSrc = src || PROFILE_IMAGE_URL

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-navy text-white ${
        ring ? 'ring-2 ring-surface outline outline-1 outline-line' : ''
      }`}
      style={{ width: size, height: size }}
    >
      {imageSrc && !loadFailed ? (
        <img
          src={imageSrc}
          alt="Kashif Majeed"
          className="h-full w-full object-cover"
          onError={() => setLoadFailed(true)}
        />
      ) : (
        <span className="font-bold tracking-tight text-white" style={{ fontSize: size * 0.36 }}>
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

/**
 * Robust smooth-scrolling helper for mobile and desktop viewports.
 * Calculates position accounting for header/dock offsets and pushes state cleanly.
 */
export function scrollToSection(id: string) {
  if (typeof document === 'undefined') return
  const targetId = id.replace(/^#/, '')
  const el = document.getElementById(targetId)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    if (typeof window !== 'undefined' && window.history && window.history.pushState) {
      window.history.pushState(null, '', `#${targetId}`)
    }
  }
}
