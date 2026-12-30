import { useState } from 'react'
import type { SupabaseClient } from '@supabase/supabase-js'
import { ScanFaceIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ErrorMessage } from '@/components/status-message'
import { hasDevicePasskey, passkeySupported, registerPasskey } from '@/lib/passkey'

/** Offers Face ID sign-in until it is set up on this device. */
export function PasskeySetup({ client }: { client: SupabaseClient }) {
  const [done, setDone] = useState(hasDevicePasskey)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  if (!passkeySupported || done) return null

  async function setUp() {
    setBusy(true)
    setError('')
    const message = await registerPasskey(client)
    setBusy(false)
    if (message) setError(message)
    else setDone(true)
  }

  return (
    <div className="mt-8 flex flex-col gap-2">
      <Button variant="outline" className="h-11" disabled={busy} onClick={() => void setUp()}>
        <ScanFaceIcon /> Face ID ilə girişi qoş
      </Button>
      {error && <ErrorMessage>{error}</ErrorMessage>}
    </div>
  )
}
