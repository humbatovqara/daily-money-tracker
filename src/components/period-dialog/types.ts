import type { Period } from '@/lib/budget'
import type { DateString } from '@/lib/date'
import type { PeriodDraft } from '@/lib/store/types'

export interface PeriodDialogProps {
  open: boolean
  onClose: () => void
  periods: Period[]
  period?: Period
  defaultStart: DateString
  onSave: (draft: PeriodDraft) => Promise<void>
  onDelete: (id: string) => Promise<void>
}
