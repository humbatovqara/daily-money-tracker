import { useEffect, useState } from 'react'
import type { Entry, Period } from '@/lib/budget'
import type { NewEntry, Store } from '@/lib/store/types'

interface LoadedEntries {
  periodId: string
  entries: Entry[]
}

/** Entries of one period; null until that period has loaded. */
export function useEntries(store: Store, period: Period | undefined, refreshKey: number) {
  const { id: periodId, startDate, endDate } = period ?? {}
  const [loaded, setLoaded] = useState<LoadedEntries | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (!periodId || !startDate || !endDate) return
    let stale = false
    store.listEntries(startDate, endDate).then(
      (entries) => {
        if (stale) return
        setLoaded({ periodId, entries })
        setFailed(false)
      },
      () => {
        if (!stale) setFailed(true)
      },
    )
    return () => {
      stale = true
    }
  }, [store, periodId, startDate, endDate, refreshKey])

  // The user may have opened another period while a change was being saved.
  const change = (update: (entries: Entry[]) => Entry[]) =>
    setLoaded((current) =>
      current && current.periodId === periodId
        ? { ...current, entries: update(current.entries) }
        : current,
    )

  const addEntry = async (newEntry: NewEntry) => {
    const entry = await store.addEntry(newEntry)
    change((entries) => [...entries.filter((e) => e.id !== entry.id), entry])
  }

  const deleteEntry = async (id: string) => {
    await store.deleteEntry(id)
    change((entries) => entries.filter((e) => e.id !== id))
  }

  const entries = loaded && loaded.periodId === periodId ? loaded.entries : null
  return { entries, failed, addEntry, deleteEntry }
}
