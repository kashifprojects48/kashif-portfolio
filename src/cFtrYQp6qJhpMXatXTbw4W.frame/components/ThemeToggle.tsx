import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Moon, Sun } from 'lucide-react'

type Theme = 'light' | 'dark'
const KEY = 'km-theme'

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(readInitial)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  const choose = (next: Theme) => {
    if (next === theme) return
    const root = document.documentElement
    root.classList.add('theme-switching')
    setTheme(next)
    try {
      localStorage.setItem(KEY, next)
    } catch {}
    window.setTimeout(() => root.classList.remove('theme-switching'), 300)
  }

  return (
    <div
      role="radiogroup"
      aria-label="Color theme"
      className="fixed right-4 top-4 z-50 flex h-10 items-center gap-0.5 rounded-full border border-line bg-surface/95 p-1 shadow-float backdrop-blur-md"
    >
      {OPTIONS.map(({ value, label, Icon }) => {
        const active = theme === value
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={label}
            title={label}
            onClick={() => choose(value)}
            className={`relative flex h-8 w-8 items-center justify-center rounded-full transition-colors duration-150 ${
              active ? (value === 'light' ? 'text-[#0F172A]' : 'text-white') : 'text-muted hover:text-ink'
            }`}
          >
            {active && (
              <motion.span
                layoutId="theme-thumb"
                transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                className={`absolute inset-0 rounded-full ${value === 'light' ? 'bg-amber' : 'bg-brand'}`}
              />
            )}
            <Icon className="relative h-4 w-4" />
          </button>
        )
      })}
    </div>
  )
}

function readInitial(): Theme {
  if (typeof window === 'undefined') return 'light'
  try {
    const saved = localStorage.getItem(KEY)
    if (saved === 'light' || saved === 'dark') return saved
  } catch {}
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

const OPTIONS: { value: Theme; label: string; Icon: typeof Sun }[] = [
  { value: 'light', label: 'Light mode', Icon: Sun },
  { value: 'dark', label: 'Dark mode', Icon: Moon },
]
