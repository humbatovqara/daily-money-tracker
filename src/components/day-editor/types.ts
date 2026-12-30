import type { Entry } from '@/lib/budget'
import type { DateString } from '@/lib/date'
import type { NewEntry } from '@/lib/store/types'

export interface DayEditorProps {
  date: DateString
  /** Entries of the whole period; only those of `date` are shown. */
  entries: Entry[]
  onAdd: (entry: NewEntry) => Promise<void>
  onDelete: (id: string) => Promise<void>
}
