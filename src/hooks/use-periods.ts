import { useCallback, useEffect, useState } from 'react'
import type { Period } from '@/lib/budget'
import type { PeriodDraft, Store } from '@/lib/store/types'

export function usePeriods(store: Store, refreshKey: number) {
  const [periods, setPeriods] = useState<Period[] | null>(null)
  const [failed, setFailed] = useState(false)

  const load = useCallback(async () => {
    try {
      setPeriods(await store.listPeriods())
      setFailed(false)
    } catch {
      setFailed(true)
    }
  }, [store])

  useEffect(() => {
    void load()
  }, [load, refreshKey])

  const savePeriod = async (draft: PeriodDraft) => {
    await store.savePeriod(draft)
    await load()
  }

  const deletePeriod = async (id: string) => {
    await store.deletePeriod(id)
    await load()
  }

  return { periods, failed, savePeriod, deletePeriod }
}
