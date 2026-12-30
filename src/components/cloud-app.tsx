import { useEffect, useMemo, useState } from 'react'
import type { SupabaseClient } from '@supabase/supabase-js'
import { Button } from '@/components/ui/button'
import { BudgetApp } from '@/components/budget-app'
import { LoginForm } from '@/components/login-form'
import { PasskeySetup } from '@/components/passkey-setup'
import { LoadingMessage } from '@/components/status-message'
import { createSupabaseStore } from '@/lib/store/supabase-store'

/** Asks for sign-in, then runs the app on Supabase data. */
export function CloudApp({ client }: { client: SupabaseClient }) {
  // undefined while the saved session is being read
  const [userId, setUserId] = useState<string | null | undefined>(undefined)
  const store = useMemo(() => createSupabaseStore(client), [client])

  useEffect(() => {
    const { data } = client.auth.onAuthStateChange((_event, session) => {
      setUserId(session?.user.id ?? null)
    })
    return () => data.subscription.unsubscribe()
  }, [client])

  if (userId === undefined) return <LoadingMessage />
  if (userId === null) return <LoginForm client={client} />

  return (
    <>
      <BudgetApp key={userId} store={store} />
      <PasskeySetup client={client} />
      <Button
        variant="link"
        className="mt-4 w-full text-muted-foreground"
        onClick={() => void client.auth.signOut({ scope: 'local' })}
      >
        Çıxış
      </Button>
    </>
  )
}
