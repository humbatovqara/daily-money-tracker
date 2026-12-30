import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

/** Null until .env.local is filled in; the app then keeps data in this browser only. */
export const supabase =
  url && key
    ? createClient(url, key, { auth: { experimental: { passkey: true } } })
    : null
