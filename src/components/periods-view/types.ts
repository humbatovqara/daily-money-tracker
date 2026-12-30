import type { Entry, Period } from '@/lib/budget'
import type { DateString } from '@/lib/date'
import type { PeriodDraft } from '@/lib/store/types'

export interface PeriodsViewProps {
  /** Newest first. */
  periods: Period[]
  /** The one being shown. */
  period: Period
  /** Entries of the shown period; null while they load. */
  entries: Entry[] | null
  /** The day open in the day view. */
  date: DateString
  today: DateString
  onSelectPeriod: (id: string) => void
  onSavePeriod: (draft: PeriodDraft) => Promise<void>
  onDeletePeriod: (id: string) => Promise<void>
  onOpenDay: (date: DateString) => void
}
