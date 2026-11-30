import React, { useEffect, useMemo, useState } from 'react'
import { addDays, format, isWeekend } from 'date-fns'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertCircle, ArrowLeft, ArrowRight, Check, Instagram, Linkedin, Loader2, Mail, Phone } from 'lucide-react'

import { supabase, type InquiryPayload } from '../../lib/supabase'
import { WHATSAPP_URL, formatPhone, phoneHref, INSTAGRAM_URL, LINKEDIN_URL, WhatsAppIcon } from './ui'

export function ContactCard({
  phone,
  email,
  prefillType,
  prefillNote,
}: {
  phone: string
  email: string
  prefillType?: string
  prefillNote?: string
}) {
  const [step, setStep] = useState(0)
  const [done, setDone] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [bookedSlots, setBookedSlots] = useState<Set<string>>(() => new Set())
  const [form, setForm] = useState<Form>(EMPTY)

  const slots = useMemo(() => buildUpcomingSlots(), [])

  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    setErrorMsg(null)
    setForm((f) => ({ ...f, [k]: v }))
  }

  useEffect(() => {
    if (!prefillType && !prefillNote) return
    setDone(false)
    setForm((prev) => ({
      ...prev,
      type: prefillType || prev.type,
      notes: prefillNote || prev.notes,
    }))
  }, [prefillType, prefillNote])

  useEffect(() => {
    if (!supabase) return
    let active = true
    supabase.rpc('get_booked_slots').then(({ data, error }) => {
      if (!active || error || !Array.isArray(data)) return
      const taken = new Set(
        data
          .map((row: { slot?: string | null }) => row?.slot)
          .filter((value): value is string => typeof value === 'string' && value.length > 0),
      )
      setBookedSlots(taken)
    })
    return () => {
      active = false
    }
  }, [])

  const canNext = [
    form.name.trim().length >= 1 && form.reach.trim().length >= 3,
    form.type !== '',
    form.timeline !== '' && form.budget !== '',
    form.followUp === 'text' || (form.slot !== '' && !bookedSlots.has(form.slot)),
  ][step]

  const submitInquiry = async () => {
    setSubmitting(true)
    setErrorMsg(null)

    const payload: InquiryPayload = {
      name: form.name.trim(),
      reach: form.reach.trim(),
      project_type: form.type,
      timeline: form.timeline,
      budget: form.budget,
      follow_up: form.followUp,
      slot: form.followUp === 'call' ? form.slot : null,
      notes: form.notes.trim() ? form.notes.trim() : null,
    }

    try {
      if (!supabase) {
        throw new Error('Backend connection is not configured.')
      }

      const { error } = await supabase.from('inquiries').insert([payload])
      if (error) {
        throw new Error(error.message || 'Could not save your inquiry. Please try again.')
      }

      if (payload.follow_up === 'call' && payload.slot) {
        setBookedSlots((prev) => {
          const nextSet = new Set(prev)
          nextSet.add(payload.slot!)
          return nextSet
        })
      }

      setDone(true)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Something went wrong while sending your request.'
      setErrorMsg(message)
    } finally {
      setSubmitting(false)
    }
  }

  const next = () => {
    if (!canNext || submitting) return
    if (step === 3) {
      void submitInquiry()
    } else {
      setErrorMsg(null)
      setStep(step + 1)
    }
  }

  return (
    <section id="contact" className="scroll-mt-24 pb-20 lg:pb-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="grid overflow-hidden rounded-3xl border border-line bg-surface shadow-card lg:grid-cols-[1fr_1.6fr]">
          {/* Direct contact */}
          <div className="flex flex-col bg-navy p-7 text-white sm:p-10">
            <h2 className="text-3xl font-extrabold leading-tight tracking-[-0.03em] text-balance sm:text-4xl">
              Tell us about your project
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-300">
              Fill in four quick steps, or skip the form and reach me directly.
            </p>

            <div className="mt-8 flex flex-col gap-3">
              <a
                href={phoneHref(phone)}
                className="flex items-center gap-3 rounded-xl bg-brand px-4 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-brand-strong"
              >
                <Phone className="h-4 w-4" /> Call Now
                <span className="ml-auto truncate text-xs font-medium text-blue-100">{formatPhone(phone)}</span>
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-white/20 px-4 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:border-white/60"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" /> Text / WhatsApp
              </a>
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-3 rounded-xl border border-white/20 px-4 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:border-white/60"
              >
                <Mail className="h-4 w-4" /> <span className="truncate">{email}</span>
              </a>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-white/20 px-3 py-2.5 text-xs font-semibold text-white transition-colors duration-150 hover:border-white/60"
                >
                  <Linkedin className="h-3.5 w-3.5 text-[#0A66C2]" /> LinkedIn
                </a>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-white/20 px-3 py-2.5 text-xs font-semibold text-white transition-colors duration-150 hover:border-white/60"
                >
                  <Instagram className="h-3.5 w-3.5 text-[#E4405F]" /> Instagram
                </a>
              </div>
            </div>

            <ul className="mt-10 space-y-3 border-t border-white/10 pt-8 lg:mt-auto">
              {['Direct access to Kashif', 'Reply within a few hours', 'Fixed scope & transparent pricing'].map((t) => (
                <li key={t} className="flex items-center gap-3 text-sm text-slate-200">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-amber text-ink">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Form */}
          <div className="flex min-w-0 flex-col p-6 sm:p-10">
            {done ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                className="flex flex-1 flex-col items-start justify-center py-10"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-live text-white">
                  <Check className="h-6 w-6" strokeWidth={3} />
                </span>
                <h3 className="mt-6 text-2xl font-extrabold tracking-tight text-ink">
                  Thanks, {form.name.trim().split(' ')[0]} — it’s with me.
                </h3>
                <p className="mt-2 max-w-md text-[15px] leading-relaxed text-body">
                  {form.followUp === 'call'
                    ? `Your call is pencilled in for ${form.slot}. I’ll send a calendar invite to ${form.reach} shortly.`
                    : `I’ll text you back at ${form.reach} within a few hours with first thoughts on your ${form.type.toLowerCase()} project.`}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setForm(EMPTY)
                    setErrorMsg(null)
                    setStep(0)
                    setDone(false)
                  }}
                  className="mt-8 text-sm font-semibold text-brand underline underline-offset-4"
                >
                  Start another request
                </button>
              </motion.div>
            ) : (
              <>
                <ol className="grid grid-cols-4 gap-2" aria-label="Form progress">
                  {STEP_LABELS.map((l, i) => (
                    <li key={l} className="min-w-0">
                      <div className="h-1 overflow-hidden rounded-full bg-line">
                        <div
                          className="h-full rounded-full bg-brand transition-[width] duration-300 ease-out-strong"
                          style={{ width: i <= step ? '100%' : '0%' }}
                        />
                      </div>
                      <p
                        className={`mt-2 truncate text-xs font-semibold ${i === step ? 'text-ink' : 'text-muted'}`}
                      >
                        {l}
                      </p>
                    </li>
                  ))}
                </ol>

                <div className="relative mt-8 min-h-[300px] flex-1">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={step}
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -12 }}
                      transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                    >
                      {step === 0 && (
                        <Fieldset title="Who should we reply to?">
                          <Field label="Your name">
                            <input
                              value={form.name}
                              onChange={(e) => set('name', e.target.value)}
                              placeholder="Sarah Whitfield"
                              className={inputCls}
                              maxLength={120}
                            />
                          </Field>
                          <Field label="Email or phone / WhatsApp">
                            <input
                              value={form.reach}
                              onChange={(e) => set('reach', e.target.value)}
                              placeholder="sarah@brand.com or +44 7700 900123"
                              className={inputCls}
                              maxLength={160}
                            />
                          </Field>
                        </Fieldset>
                      )}

                      {step === 1 && (
                        <Fieldset title="What are we building?">
                          <div className="grid grid-cols-2 gap-3">
                            {PROJECT_TYPES.map((t) => (
                              <Choice key={t.v} active={form.type === t.v} onClick={() => set('type', t.v)}>
                                <span className="block text-sm font-bold text-ink">{t.v}</span>
                                <span className="mt-0.5 block text-xs text-muted">{t.d}</span>
                              </Choice>
                            ))}
                          </div>
                          <Field label="Brief project notes (optional)">
                            <textarea
                              value={form.notes}
                              onChange={(e) => set('notes', e.target.value)}
                              placeholder="Share a link, goal, or anything helpful..."
                              rows={2}
                              maxLength={2000}
                              className={inputCls}
                            />
                          </Field>
                        </Fieldset>
                      )}

                      {step === 2 && (
                        <Fieldset title="Timeline & budget">
                          <Group label="When do you want to launch?">
                            {TIMELINES.map((t) => (
                              <Chip key={t} active={form.timeline === t} onClick={() => set('timeline', t)}>
                                {t}
                              </Chip>
                            ))}
                          </Group>
                          <Group label="Approximate budget (USD)">
                            {BUDGETS.map((b) => (
                              <Chip key={b} active={form.budget === b} onClick={() => set('budget', b)}>
                                {b}
                              </Chip>
                            ))}
                          </Group>
                        </Fieldset>
                      )}

                      {step === 3 && (
                        <Fieldset title="How should we follow up?">
                          <div className="grid grid-cols-2 gap-3">
                            <Choice active={form.followUp === 'call'} onClick={() => set('followUp', 'call')}>
                              <span className="block text-sm font-bold text-ink">Pick a call slot</span>
                              <span className="mt-0.5 block text-xs text-muted">20 min, free</span>
                            </Choice>
                            <Choice active={form.followUp === 'text'} onClick={() => set('followUp', 'text')}>
                              <span className="block text-sm font-bold text-ink">Request a text back</span>
                              <span className="mt-0.5 block text-xs text-muted">Within a few hours</span>
                            </Choice>
                          </div>
                          {form.followUp === 'call' && (
                            <div className="space-y-3">
                              {slots.map((d) => (
                                <div key={d.day} className="flex flex-col gap-2 sm:flex-row sm:items-center">
                                  <p className="w-24 shrink-0 text-xs font-semibold text-muted">{d.day}</p>
                                  <div className="flex flex-wrap gap-2">
                                    {d.times.map((t) => {
                                      const v = `${d.day}, ${t}`
                                      const taken = bookedSlots.has(v)
                                      return (
                                        <Chip
                                          key={v}
                                          active={form.slot === v}
                                          disabled={taken}
                                          onClick={() => {
                                            if (!taken) set('slot', v)
                                          }}
                                        >
                                          {taken ? `${t} (Booked)` : t}
                                        </Chip>
                                      )
                                    })}
                                  </div>
                                </div>
                              ))}
                              <p className="text-xs text-muted">Times shown in your local time zone.</p>
                            </div>
                          )}
                        </Fieldset>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="mt-4 flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-400"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="mt-8 flex items-center justify-between gap-3 border-t border-line pt-6">
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={() => {
                      setErrorMsg(null)
                      setStep(Math.max(0, step - 1))
                    }}
                    className={`inline-flex items-center gap-1.5 text-sm font-semibold text-body hover:text-ink disabled:opacity-40 ${
                      step === 0 ? 'invisible' : ''
                    }`}
                  >
                    <ArrowLeft className="h-4 w-4" /> Back
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    disabled={!canNext || submitting}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-[background-color,opacity,transform] duration-150 ease-out-strong hover:bg-brand-strong active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        {step === 3 ? (form.followUp === 'call' ? 'Confirm call' : 'Request text back') : 'Continue'}
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function buildUpcomingSlots(): { day: string; times: string[] }[] {
  const timeSets = [
    ['10:00', '13:30', '16:00'],
    ['09:30', '12:00', '17:30'],
    ['11:00', '15:00'],
  ]
  const days: string[] = []
  let cursor = addDays(new Date(), 1)
  while (days.length < 3) {
    if (!isWeekend(cursor)) {
      days.push(format(cursor, 'EEE, d MMM'))
    }
    cursor = addDays(cursor, 1)
  }
  return days.map((day, idx) => ({ day, times: timeSets[idx] }))
}

function Fieldset({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="space-y-5">
      <legend className="mb-5 text-xl font-bold tracking-tight text-ink">{title}</legend>
      {children}
    </fieldset>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-ink">{label}</span>
      {children}
    </label>
  )
}

function Group({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-2 text-sm font-semibold text-ink">{label}</p>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  )
}

function Choice({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-xl border p-4 text-left transition-[border-color,background-color,box-shadow] duration-150 ${
        active ? 'border-brand bg-brand-soft ring-1 ring-brand' : 'border-line bg-surface hover:border-line-strong'
      }`}
    >
      {children}
    </button>
  )
}

function Chip({
  active,
  disabled,
  onClick,
  children,
}: {
  active: boolean
  disabled?: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      aria-pressed={active}
      className={`whitespace-nowrap rounded-full border px-3.5 py-2 text-sm font-medium transition-[border-color,background-color,color] duration-150 disabled:cursor-not-allowed disabled:opacity-40 ${
        active ? 'border-brand bg-brand text-white' : 'border-line bg-surface text-body hover:border-line-strong'
      }`}
    >
      {children}
    </button>
  )
}

const inputCls =
  'w-full rounded-xl border border-line bg-canvas px-4 py-3 text-[15px] text-ink placeholder:text-slate-400 outline-none transition-[border-color,box-shadow] duration-150 focus:border-brand focus:ring-4 focus:ring-brand/15'

type Form = {
  name: string
  reach: string
  type: string
  notes: string
  timeline: string
  budget: string
  followUp: 'call' | 'text'
  slot: string
}

const EMPTY: Form = { name: '', reach: '', type: '', notes: '', timeline: '', budget: '', followUp: 'call', slot: '' }

const STEP_LABELS = ['Contact', 'Project', 'Timeline', 'Follow-up']

const PROJECT_TYPES = [
  { v: 'Web', d: 'SaaS, dashboard, site' },
  { v: 'Mobile App', d: 'iOS & Android' },
  { v: 'Shopify', d: 'Store, theme or app' },
  { v: 'Other', d: 'APIs, integrations, AI' },
]

const TIMELINES = ['ASAP', '1–2 months', '3+ months', 'Just exploring']
const BUDGETS = ['Under $2k', '$2k–$5k', '$5k–$15k', '$15k+']
