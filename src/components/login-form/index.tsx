import { useState, type FormEvent } from 'react'
import { ScanFaceIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ErrorMessage } from '@/components/error-message'
import { LoginHero } from '@/components/login-hero'
import { PasswordInput } from '@/components/password-input'
import { hasDevicePasskey, signInWithPasskey } from '@/lib/passkey'
import { styles } from './styles'
import type { LoginFormProps } from './types'

export function LoginForm({ client }: LoginFormProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(event: FormEvent) {
    event.preventDefault()
    setBusy(true)
    setError('')
    const { error } = await client.auth.signInWithPassword({ email, password })
    setBusy(false)
    if (error) {
      setError(
        error.code === 'invalid_credentials'
          ? 'Email və ya şifrə yanlışdır'
          : 'Daxil olmaq alınmadı. Bir az sonra yenidən cəhd et.',
      )
    }
  }

  async function signInWithFaceId() {
    setBusy(true)
    setError('')
    const message = await signInWithPasskey(client)
    setBusy(false)
    if (message) setError(message)
  }

  // Without a passkey on the device, iOS would only show a QR code.
  const offerFaceId = hasDevicePasskey()

  return (
    <div className={styles.root}>
      <LoginHero />
      <form className={styles.form} onSubmit={submit}>
        {offerFaceId && (
          <>
            <Button
              type="button"
              className={styles.button}
              disabled={busy}
              onClick={() => void signInWithFaceId()}
            >
              <ScanFaceIcon /> Face ID ilə daxil ol
            </Button>
            <div className={styles.divider}>və ya şifrə ilə</div>
          </>
        )}
        <div className={styles.field}>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            autoComplete="username"
            required
            className={styles.input}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>
        <div className={styles.field}>
          <Label htmlFor="password">Şifrə</Label>
          <PasswordInput
            id="password"
            autoComplete="current-password"
            required
            className={styles.input}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>
        {error && <ErrorMessage>{error}</ErrorMessage>}
        <Button
          type="submit"
          variant={offerFaceId ? 'outline' : 'default'}
          className={styles.button}
          disabled={busy}
        >
          Daxil ol
        </Button>
      </form>
    </div>
  )
}
