import type { Period } from '@/lib/budget'
import type { DateString } from '@/lib/date'
import type { Store } from '@/lib/store/types'

export interface DayCalendarProps {
  store: Store
  periods: Period[]
  date: DateString
  today: DateString
  /** Any change loads the balances again. */
  refreshKey: string
  /** Whether a day can be opened: not in the future and inside a period. */
  isSelectable: (date: DateString) => boolean
  onSelect: (date: DateString) => void
}
