import { useEffect, useState } from 'react'
import { getDayBalances, type Period } from '@/lib/budget'
import type { DateString } from '@/lib/date'
import type { Qepik } from '@/lib/money'
import type { Store } from '@/lib/store/types'

interface DayBalancesQuery {
  store: Store
  periods: Period[]
  from: DateString
  to: DateString
  today: DateString
  /** Any change loads the balances again. */
  refreshKey: string
}

/** What was left of the limit on each day of a date range. */
export function useDayBalances({ store, periods, from, to, today, refreshKey }: DayBalancesQuery) {
  const [balances, setBalances] = useState<ReadonlyMap<DateString, Qepik>>(new Map())
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let stale = false
    store.listEntries(from, to).then(
      (entries) => {
        if (stale) return
        setBalances(getDayBalances(periods, entries, { from, to, today }))
        setFailed(false)
      },
      () => {
        if (!stale) setFailed(true)
      },
    )
    return () => {
      stale = true
    }
  }, [store, periods, from, to, today, refreshKey])

  return { balances, failed }
}
