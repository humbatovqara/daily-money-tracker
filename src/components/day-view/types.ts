import type { Entry, Period } from '@/lib/budget'
import type { DateString } from '@/lib/date'
import type { NewEntry } from '@/lib/store/types'

export interface DayViewProps {
  period: Period
  /** Entries of the whole period. */
  entries: Entry[]
  date: DateString
  today: DateString
  onAdd: (entry: NewEntry) => Promise<void>
  onDelete: (id: string) => Promise<void>
  onOpenTable: () => void
}
