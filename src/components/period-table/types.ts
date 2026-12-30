import type { Period } from '@/lib/budget'
import type { DateString } from '@/lib/date'
import type { Store } from '@/lib/store/types'

export interface PeriodTableProps {
  store: Store
  period: Period
  today: DateString
  refreshKey: number
}
