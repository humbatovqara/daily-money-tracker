import type { DateString } from '@/lib/date'

export interface DateBarProps {
  date: DateString
  today: DateString
  /** Whether a day can be opened: not in the future and inside a period. */
  isSelectable: (date: DateString) => boolean
  onSelect: (date: DateString) => void
}
