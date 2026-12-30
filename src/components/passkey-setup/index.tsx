import { useState } from 'react'
import { ScanFaceIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ErrorMessage } from '@/components/error-message'
import { hasDevicePasskey, passkeySupported, registerPasskey } from '@/lib/passkey'
import { styles } from './styles'
import type { PasskeySetupProps } from './types'

/** Offers Face ID sign-in until it is set up on this device. */
export function PasskeySetup({ client }: PasskeySetupProps) {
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
    <div className={styles.root}>
      <Button variant="outline" className={styles.button} disabled={busy} onClick={() => void setUp()}>
        <ScanFaceIcon /> Face ID ilə girişi qoş
      </Button>
      {error && <ErrorMessage>{error}</ErrorMessage>}
    </div>
  )
}
