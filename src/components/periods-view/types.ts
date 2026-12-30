import type { Period } from '@/lib/budget'
import type { DateString } from '@/lib/date'
import type { PeriodDraft, Store } from '@/lib/store/types'

export interface PeriodsViewProps {
  store: Store
  /** Newest first, at least one. */
  periods: Period[]
  today: DateString
  refreshKey: number
  onSavePeriod: (draft: PeriodDraft) => Promise<void>
}
