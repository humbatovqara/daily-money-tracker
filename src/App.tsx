import { AppHeader } from '@/components/app-header'
import { BudgetApp } from '@/components/budget-app'
import { CloudApp } from '@/components/cloud-app'
import { localStore } from '@/lib/store/local-store'
import { supabase } from '@/lib/supabase'

export default function App() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col overflow-x-clip px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(2rem,env(safe-area-inset-bottom))]">
      {supabase ? (
        <CloudApp client={supabase} />
      ) : (
        <>
          <AppHeader>
            <span className="text-xs text-muted-foreground">Sınaq rejimi</span>
          </AppHeader>
          <BudgetApp store={localStore} />
          <p className="mt-8 text-center text-xs text-muted-foreground">
            Məlumat yalnız bu brauzerdə saxlanır.
          </p>
        </>
      )}
    </main>
  )
}
