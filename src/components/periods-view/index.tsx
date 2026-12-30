import { useState } from 'react'
import { ChevronLeftIcon, ChevronRightIcon, PencilIcon, PlusIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PeriodDialog } from '@/components/period-dialog'
import { PeriodTable } from '@/components/period-table'
import { findPeriod } from '@/lib/budget'
import { addDays, formatDay } from '@/lib/date'
import { formatMoney } from '@/lib/money'
import { styles } from './styles'
import type { PeriodsViewProps } from './types'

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
    <div className={styles.root}>
      <div className={styles.navigation}>
        <Button
          variant="ghost"
          className={styles.navButton}
          aria-label="Əvvəlki dövr"
          disabled={!older}
          onClick={() => setSelectedId(older.id)}
        >
          <ChevronLeftIcon />
        </Button>
        <div className={styles.heading}>
          <h1 className={styles.dates}>
            {formatDay(selected.startDate)} – {formatDay(selected.endDate)}
          </h1>
          <p className={styles.amount}>{formatMoney(selected.amount)}</p>
        </div>
        <Button
          variant="ghost"
          className={styles.navButton}
          aria-label="Növbəti dövr"
          disabled={!newer}
          onClick={() => setSelectedId(newer.id)}
        >
          <ChevronRightIcon />
        </Button>
      </div>

      <div className={styles.actions}>
        <Button variant="outline" className={styles.actionButton} onClick={() => setDialog('edit')}>
          <PencilIcon /> Dəyiş
        </Button>
        <Button variant="outline" className={styles.actionButton} onClick={() => setDialog('new')}>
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
