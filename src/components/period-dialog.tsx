import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { PeriodForm } from '@/components/period-form'
import type { Period } from '@/lib/budget'
import type { DateString } from '@/lib/date'
import type { PeriodDraft } from '@/lib/store/types'

interface PeriodDialogProps {
  open: boolean
  onClose: () => void
  periods: Period[]
  period?: Period
  defaultStart: DateString
  onSave: (draft: PeriodDraft) => Promise<void>
}

export function PeriodDialog({ open, onClose, onSave, ...form }: PeriodDialogProps) {
  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{form.period ? 'Dövrü dəyiş' : 'Yeni dövr'}</DialogTitle>
        </DialogHeader>
        <PeriodForm
          {...form}
          onSave={async (draft) => {
            await onSave(draft)
            onClose()
          }}
        />
      </DialogContent>
    </Dialog>
  )
}
