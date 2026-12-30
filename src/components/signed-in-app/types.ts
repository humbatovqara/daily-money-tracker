import type { SupabaseClient } from '@supabase/supabase-js'

export interface SignedInAppProps {
  client: SupabaseClient
  email: string
}
