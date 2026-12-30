import { BudgetApp } from '@/components/budget-app'
import { CloudApp } from '@/components/cloud-app'
import { localStore } from '@/lib/store/local-store'
import { supabase } from '@/lib/supabase'

export default function App() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(2rem,env(safe-area-inset-bottom))]">
      {supabase ? (
        <CloudApp client={supabase} />
      ) : (
        <>
          <BudgetApp store={localStore} />
          <p className="mt-8 text-center text-xs text-muted-foreground">
            Sınaq rejimi: məlumat yalnız bu brauzerdə saxlanır.
          </p>
        </>
      )}
    </main>
  )
}
