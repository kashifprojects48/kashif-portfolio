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
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    // The page scrolls inside this viewport-height shell, so the document itself never grows taller than
    // the screen and the fixed docks (portalled to <body>) can only ever sit at the bottom of the viewport.
    <div className="relative h-dvh min-w-0 overflow-y-auto scroll-smooth bg-canvas font-sans text-ink antialiased motion-reduce:scroll-auto">

      <Navbar />
      <main>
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
