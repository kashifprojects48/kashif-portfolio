import { Instagram, Linkedin } from 'lucide-react'

import { Avatar, formatPhone, phoneHref, INSTAGRAM_URL, LINKEDIN_URL, WHATSAPP_URL, WhatsAppIcon } from './ui'

export function Footer({ phone, email }: { phone: string; email: string }) {
  return (
    <footer className="border-t border-line bg-surface pb-28">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <Avatar size={36} ring={false} />
          <div className="leading-tight">
            <p className="text-sm font-bold text-ink">Kashif Majeed</p>
            <p className="text-xs text-muted">kashifprojects48@gmail.com</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-body">
          <a href={`mailto:${email}`} className="hover:text-ink">
            {email}
          </a>
          <a href={phoneHref(phone)} className="hover:text-ink">
            {formatPhone(phone)}
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-body transition-colors duration-150 hover:text-ink"
            aria-label="WhatsApp"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>{formatPhone(phone)}</span>
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-body transition-colors duration-150 hover:text-ink"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="h-4 w-4 text-[#0A66C2]" /> LinkedIn
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-body transition-colors duration-150 hover:text-ink"
            aria-label="Instagram Profile"
          >
            <Instagram className="h-4 w-4 text-[#E4405F]" /> Instagram
          </a>
          <span className="text-muted">© {new Date().getFullYear()} Kashif Majeed</span>
        </div>
      </div>
    </footer>
  )
}
