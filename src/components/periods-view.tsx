import { useState } from 'react'
import { ChevronLeftIcon, ChevronRightIcon, PencilIcon, PlusIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PeriodDialog } from '@/components/period-dialog'
import { PeriodTable } from '@/components/period-table'
import { findPeriod, type Period } from '@/lib/budget'
import { addDays, formatDay, type DateString } from '@/lib/date'
import { formatMoney } from '@/lib/money'
import type { PeriodDraft, Store } from '@/lib/store/types'

interface PeriodsViewProps {
  store: Store
  /** Newest first, at least one. */
  periods: Period[]
  today: DateString
  refreshKey: number
  onSavePeriod: (draft: PeriodDraft) => Promise<void>
}

export function PeriodsView({
  store,
  periods,
  today,
  refreshKey,
  onSavePeriod,
}: PeriodsViewProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [dialog, setDialog] = useState<'edit' | 'new' | null>(null)

  const selected =
    periods.find((p) => p.id === selectedId) ?? findPeriod(periods, today) ?? periods[0]
  const index = periods.indexOf(selected)
  const older = periods[index + 1]
  const newer = periods[index - 1]

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <Button
          variant="ghost"
          className="size-11"
          aria-label="Əvvəlki dövr"
          disabled={!older}
          onClick={() => setSelectedId(older.id)}
        >
          <ChevronLeftIcon />
        </Button>
        <div className="text-center">
          <h1 className="font-medium">
            {formatDay(selected.startDate)} – {formatDay(selected.endDate)}
          </h1>
          <p className="text-sm text-muted-foreground">{formatMoney(selected.amount)}</p>
        </div>
        <Button
          variant="ghost"
          className="size-11"
          aria-label="Növbəti dövr"
          disabled={!newer}
          onClick={() => setSelectedId(newer.id)}
        >
          <ChevronRightIcon />
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <Button variant="outline" className="h-10" onClick={() => setDialog('edit')}>
          <PencilIcon /> Dəyiş
        </Button>
        <Button variant="outline" className="h-10" onClick={() => setDialog('new')}>
          <PlusIcon /> Yeni dövr
        </Button>
      </div>

      <PeriodTable
        key={selected.id}
        store={store}
        period={selected}
        today={today}
        refreshKey={refreshKey}
      />

      <PeriodDialog
        open={dialog !== null}
        onClose={() => setDialog(null)}
        periods={periods}
        period={dialog === 'edit' ? selected : undefined}
        defaultStart={addDays(periods[0].endDate, 1)}
        onSave={onSavePeriod}
      />
    </div>
  )
}
