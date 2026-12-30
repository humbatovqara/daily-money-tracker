import type { Period } from '@/lib/budget'
import type { DateString } from '@/lib/date'
import type { PeriodDraft } from '@/lib/store/types'

export interface PeriodFormProps {
  periods: Period[]
  /** The period to change; without it the form creates a new one. */
  period?: Period
  defaultStart: DateString
  onSave: (draft: PeriodDraft) => Promise<void>
}
