import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim() ?? ''
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() ?? ''

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: false,
      },
    })
  : null

export type InquiryPayload = {
  name: string
  reach: string
  project_type: string
  timeline: string
  budget: string
  follow_up: 'call' | 'text'
  slot: string | null
  notes?: string | null
}

export type PortfolioProject = {
  id: string
  slug: string
  kind: string
  title: string
  summary: string
  challenge: string
  solution: string
  result: string
  result_label: string
  tags: string[]
  image_url: string
  image_alt: string
  live_url: string | null
  sort_order: number
}
