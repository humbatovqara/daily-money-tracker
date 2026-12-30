import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { PeriodForm } from '@/components/period-form'
import type { PeriodDialogProps } from './types'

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
