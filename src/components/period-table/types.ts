import type { Entry, Period } from '@/lib/budget'
import type { DateString } from '@/lib/date'

export interface PeriodTableProps {
  period: Period
  entries: Entry[]
  today: DateString
  onOpenDay: (date: DateString) => void
}
