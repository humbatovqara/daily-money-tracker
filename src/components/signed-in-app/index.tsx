import { useMemo } from 'react'
import { AppHeader } from '@/components/app-header'
import { BudgetApp } from '@/components/budget-app'
import { ErrorMessage } from '@/components/error-message'
import { UserMenu } from '@/components/user-menu'
import { usePasskeySetup } from '@/hooks/use-passkey-setup'
import { createSupabaseStore } from '@/lib/store/supabase-store'
import type { SignedInAppProps } from './types'

export function SignedInApp({ client, email }: SignedInAppProps) {
  const store = useMemo(() => createSupabaseStore(client), [client])
  const passkey = usePasskeySetup(client)

  return (
    <>
      <AppHeader>
        <UserMenu
          email={email}
          onSetUpPasskey={passkey.available ? () => void passkey.setUp() : undefined}
          onSignOut={() => void client.auth.signOut({ scope: 'local' })}
        />
      </AppHeader>
      {passkey.error && <ErrorMessage>{passkey.error}</ErrorMessage>}
      <BudgetApp store={store} />
    </>
  )
}
