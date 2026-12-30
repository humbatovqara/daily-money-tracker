import { useEffect, useState } from 'react'
import type { User } from '@supabase/supabase-js'
import { LoadingMessage } from '@/components/loading-message'
import { LoginForm } from '@/components/login-form'
import { SignedInApp } from '@/components/signed-in-app'
import type { CloudAppProps } from './types'

/** Asks for sign-in, then runs the app on Supabase data. */
export function CloudApp({ client }: CloudAppProps) {
  // undefined while the saved session is being read
  const [user, setUser] = useState<User | null | undefined>(undefined)

  useEffect(() => {
    const { data } = client.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })
    return () => data.subscription.unsubscribe()
  }, [client])

  if (user === undefined) return <LoadingMessage />
  if (user === null) return <LoginForm client={client} />
  return <SignedInApp key={user.id} client={client} email={user.email ?? ''} />
}
