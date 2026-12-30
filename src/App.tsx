import { AppHeader } from '@/components/app-header'
import { BudgetApp } from '@/components/budget-app'
import { CloudApp } from '@/components/cloud-app'
import { localStore } from '@/lib/store/local-store'
import { supabase } from '@/lib/supabase'

export default function App() {
  return (
    <main className="flex min-h-dvh flex-col overflow-x-clip pt-[env(safe-area-inset-top)]">
      {supabase ? (
        <CloudApp client={supabase} />
      ) : (
        <>
          <AppHeader>
            <span className="text-right text-xs text-muted-foreground">
              Sınaq rejimi: məlumat bu brauzerdədir
            </span>
          </AppHeader>
          <BudgetApp store={localStore} />
        </>
      )}
    </main>
  )
}
