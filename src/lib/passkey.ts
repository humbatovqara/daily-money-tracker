import type { SupabaseClient } from '@supabase/supabase-js'

/** Remembers that this device already has a passkey, so setup is not offered again. */
const DEVICE_KEY = 'passkey-on-this-device'

export const passkeySupported = 'PublicKeyCredential' in window

export const hasDevicePasskey = () => localStorage.getItem(DEVICE_KEY) !== null
const rememberDevicePasskey = () => localStorage.setItem(DEVICE_KEY, '1')

function describeError(error: { code?: string }, fallback: string): string {
  return error.code === 'passkey_disabled'
    ? 'Face ID ilə giriş Supabase-də hələ aktiv edilməyib.'
    : fallback
}

/** Both functions return an error message, or null on success. */
export async function registerPasskey(client: SupabaseClient): Promise<string | null> {
  const { error } = await client.auth.registerPasskey()
  if (error && error.code !== 'ERROR_AUTHENTICATOR_PREVIOUSLY_REGISTERED') {
    return describeError(error, 'Face ID qoşulmadı. Yenidən cəhd et.')
  }
  rememberDevicePasskey()
  return null
}

export async function signInWithPasskey(client: SupabaseClient): Promise<string | null> {
  const { error } = await client.auth.signInWithPasskey()
  if (error) return describeError(error, 'Face ID ilə giriş alınmadı. Yenidən cəhd et və ya şifrə yaz.')
  rememberDevicePasskey()
  return null
}
