import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { DeletePeriod } from '@/components/delete-period'
import { PeriodForm } from '@/components/period-form'
import type { PeriodDialogProps } from './types'

export function PeriodDialog({ open, onClose, onSave, onDelete, ...form }: PeriodDialogProps) {
  const { period } = form

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{period ? 'Dövrü dəyiş' : 'Yeni dövr'}</DialogTitle>
        </DialogHeader>
        <PeriodForm
          {...form}
          onSave={async (draft) => {
            await onSave(draft)
            onClose()
          }}
        />
        {period && (
          <DeletePeriod
            onDelete={async () => {
              await onDelete(period.id)
              onClose()
            }}
          />
        )}
      </DialogContent>
    </Dialog>
  )
}
