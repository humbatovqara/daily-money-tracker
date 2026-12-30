import type { DayRow } from '@/lib/budget'
import type { DateString } from '@/lib/date'

export interface PeriodTableProps {
  /** One row per day, oldest first. */
  rows: DayRow[]
  selectedDate: DateString
  onOpenDay: (date: DateString) => void
}
