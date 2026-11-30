/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL?: string
  readonly VITE_SUPABASE_ANON_KEY?: string
  readonly VITE_CONTACT_PHONE?: string
  readonly VITE_CONTACT_EMAIL?: string
  readonly VITE_WHATSAPP_NUMBER?: string
  readonly VITE_INSTAGRAM_URL?: string
  readonly VITE_LINKEDIN_URL?: string
  readonly VITE_PROFILE_IMAGE_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
