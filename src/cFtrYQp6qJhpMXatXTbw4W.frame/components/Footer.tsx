import { Avatar, phoneHref } from './ui'

export function Footer({ phone, email }: { phone: string; email: string }) {
  return (
    <footer className="border-t border-line bg-surface pb-28">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <Avatar size={36} ring={false} />
          <div className="leading-tight">
            <p className="text-sm font-bold text-ink">Kashif Majeed</p>
            <p className="text-xs text-muted">kashifmajeed.com</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-body">
          <a href={`mailto:${email}`} className="hover:text-ink">
            {email}
          </a>
          <a href={phoneHref(phone)} className="hover:text-ink">
            {phone}
          </a>
          <span className="text-muted">© {new Date().getFullYear()} Kashif Majeed</span>
        </div>
      </div>
    </footer>
  )
}
