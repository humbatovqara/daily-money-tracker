import { useState } from 'react'
import { ArrowLeftIcon, ChevronLeftIcon, ChevronRightIcon, PencilIcon, PlusIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { LoadingMessage } from '@/components/loading-message'
import { PeriodDialog } from '@/components/period-dialog'
import { PeriodTable } from '@/components/period-table'
import { SlideIn } from '@/components/slide-in'
import { addDays, formatDay } from '@/lib/date'
import { formatMoney } from '@/lib/money'
import { styles } from './styles'
import type { PeriodsViewProps } from './types'

export function PeriodsView({
  periods,
  period,
  entries,
  today,
  onSelectPeriod,
  onSavePeriod,
  onOpenDay,
  onBack,
}: PeriodsViewProps) {
  const [dialog, setDialog] = useState<'edit' | 'new' | null>(null)
  const index = periods.indexOf(period)
  const older = periods[index + 1]
  const newer = periods[index - 1]

  return (
    <div className={styles.root}>
      <Button variant="ghost" className={styles.back} onClick={onBack}>
        <ArrowLeftIcon /> Geri
      </Button>

      <div className={styles.navigation}>
        <Button
          variant="ghost"
          className={styles.navButton}
          aria-label="Əvvəlki dövr"
          disabled={!older}
          onClick={() => onSelectPeriod(older.id)}
        >
          <ChevronLeftIcon />
        </Button>
        <div className={styles.heading}>
          <h1 className={styles.dates}>
            {formatDay(period.startDate)} – {formatDay(period.endDate)}
          </h1>
          <p className={styles.amount}>{formatMoney(period.amount)}</p>
        </div>
        <Button
          variant="ghost"
          className={styles.navButton}
          aria-label="Növbəti dövr"
          disabled={!newer}
          onClick={() => onSelectPeriod(newer.id)}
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

      {entries ? (
        <SlideIn key={period.id}>
          <PeriodTable period={period} entries={entries} today={today} onOpenDay={onOpenDay} />
        </SlideIn>
      ) : (
        <LoadingMessage />
      )}

      <PeriodDialog
        open={dialog !== null}
        onClose={() => setDialog(null)}
        periods={periods}
        period={dialog === 'edit' ? period : undefined}
        defaultStart={addDays(periods[0].endDate, 1)}
        onSave={onSavePeriod}
      />
    </div>
  )
}
