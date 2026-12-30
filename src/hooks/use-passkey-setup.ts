import { useState } from 'react'
import type { SupabaseClient } from '@supabase/supabase-js'
import { hasDevicePasskey, passkeySupported, registerPasskey } from '@/lib/passkey'

/** Face ID setup for this device; `available` is false once it is done. */
export function usePasskeySetup(client: SupabaseClient) {
  const [available, setAvailable] = useState(() => passkeySupported && !hasDevicePasskey())
  const [error, setError] = useState('')

  async function setUp() {
    setError('')
    const message = await registerPasskey(client)
    if (message) setError(message)
    else setAvailable(false)
  }

  return { available, error, setUp }
}
