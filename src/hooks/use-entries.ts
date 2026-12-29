import { useEffect, useState } from 'react'
import type { Entry, Period } from '@/lib/budget'
import type { NewEntry, Store } from '@/lib/store/types'

export function useEntries(store: Store, period: Period, refreshKey: number) {
  const { startDate, endDate } = period
  const [entries, setEntries] = useState<Entry[] | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let stale = false
    store.listEntries(startDate, endDate).then(
      (loaded) => {
        if (stale) return
        setEntries(loaded)
        setFailed(false)
      },
      () => {
        if (!stale) setFailed(true)
      },
    )
    return () => {
      stale = true
    }
  }, [store, startDate, endDate, refreshKey])

  const addEntry = async (newEntry: NewEntry) => {
    const entry = await store.addEntry(newEntry)
    setEntries((current) => [...(current ?? []).filter((e) => e.id !== entry.id), entry])
  }

  const deleteEntry = async (id: string) => {
    await store.deleteEntry(id)
    setEntries((current) => (current ?? []).filter((e) => e.id !== id))
  }

  return { entries, failed, addEntry, deleteEntry }
}
