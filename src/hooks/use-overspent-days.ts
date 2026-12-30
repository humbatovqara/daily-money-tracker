import { useEffect, useState } from 'react'
import { findOverspentDays, type Period } from '@/lib/budget'
import type { DateString } from '@/lib/date'
import type { Store } from '@/lib/store/types'

/** Days between two dates on which more than the daily limit was spent. */
export function useOverspentDays(
  store: Store,
  periods: Period[],
  from: DateString,
  to: DateString,
  today: DateString,
) {
  const [days, setDays] = useState<DateString[]>([])
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let stale = false
    store.listEntries(from, to).then(
      (entries) => {
        if (stale) return
        setDays(findOverspentDays(periods, entries, today))
        setFailed(false)
      },
      () => {
        if (!stale) setFailed(true)
      },
    )
    return () => {
      stale = true
    }
  }, [store, periods, from, to, today])

  return { days, failed }
}
