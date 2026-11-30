import { useState } from 'react'

import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Metrics } from './components/Metrics'
import { About } from './components/About'
import { Services } from './components/Services'
import { Work } from './components/Work'
import { Process } from './components/Process'
import { Reviews } from './components/Reviews'
import { FaqContact } from './components/FaqContact'
import { Footer } from './components/Footer'
import { Docks } from './components/Docks'
import { ThemeToggle } from './components/ThemeToggle'
import { scrollToSection } from './components/ui'

type Props = Partial<typeof args> & {
  onBookCall?: () => void
}

export default function Home(props: Props) {
  const { available, phone, email, rating, showDocks } = { ...args, ...props }
  const contact = { phone, email }
  const [prefill, setPrefill] = useState<{ type?: string; note?: string }>({})

  const handleSelectProject = (projectType: string, projectTitle: string) => {
    setPrefill({
      type: projectType,
      note: `Interested in a build similar to: ${projectTitle}`,
    })
    scrollToSection('contact')
  }

  return (
    <div className="relative min-h-screen min-w-0 bg-canvas font-sans text-ink antialiased">
      <Navbar />
      <main className="pb-28 md:pb-12">
        <Hero available={available} rating={rating} {...contact} />
        <Metrics rating={rating} />
        <About />
        <Services />
        <Work onStartSimilar={handleSelectProject} />
        <Process />
        <Reviews />
        <FaqContact {...contact} prefillType={prefill.type} prefillNote={prefill.note} />
      </main>
      <Footer {...contact} />
      {showDocks && <Docks />}
      <ThemeToggle />
    </div>
  )
}

export const args = {
  available: true,
  phone: import.meta.env.VITE_CONTACT_PHONE?.trim() || '+923286578192',
  email: import.meta.env.VITE_CONTACT_EMAIL?.trim() || 'kashifprojects48@gmail.com',
  rating: '4.9',
  showDocks: true,
}

export const argTypes = {
  available: { control: 'boolean' },
  phone: { control: 'text' },
  email: { control: 'text' },
  rating: { control: 'text' },
  showDocks: { control: 'boolean' },
}
