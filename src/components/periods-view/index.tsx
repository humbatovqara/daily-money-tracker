import { useState } from 'react'
import { ChevronLeftIcon, ChevronRightIcon, PencilIcon, PlusIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { LoadingMessage } from '@/components/loading-message'
import { PeriodDialog } from '@/components/period-dialog'
import { PeriodSummary } from '@/components/period-summary'
import { PeriodTable } from '@/components/period-table'
import { SlideIn } from '@/components/slide-in'
import { buildDayRows } from '@/lib/budget'
import { addDays, formatDay } from '@/lib/date'
import { styles } from './styles'
import type { PeriodsViewProps } from './types'

export function PeriodsView({
  periods,
  period,
  entries,
  date,
  today,
  onSelectPeriod,
  onSavePeriod,
  onDeletePeriod,
  onOpenDay,
}: PeriodsViewProps) {
  const [dialog, setDialog] = useState<'edit' | 'new' | null>(null)
  const index = periods.indexOf(period)
  const older = periods[index + 1]
  const newer = periods[index - 1]
  const rows = entries && buildDayRows(period, entries, today)

  return (
    <div className={styles.root}>
      <div className={styles.navigation}>
        <Button
          variant="outline"
          className={styles.navButton}
          aria-label="Əvvəlki dövr"
          disabled={!older}
          onClick={() => onSelectPeriod(older.id)}
        >
          <ChevronLeftIcon />
        </Button>
        <h2 className={styles.dates}>
          {formatDay(period.startDate)} – {formatDay(period.endDate)}
        </h2>
        <Button
          variant="outline"
          className={styles.navButton}
          aria-label="Növbəti dövr"
          disabled={!newer}
          onClick={() => onSelectPeriod(newer.id)}
        >
          <ChevronRightIcon />
        </Button>
      </div>

      {rows ? (
        <SlideIn key={period.id} className={styles.content}>
          <Card>
            <CardContent>
              <PeriodSummary period={period} rows={rows} />
            </CardContent>
            <CardFooter className={styles.actions}>
              <Button variant="ghost" className={styles.action} onClick={() => setDialog('edit')}>
                <PencilIcon /> Dəyiş
              </Button>
              <Button variant="ghost" className={styles.action} onClick={() => setDialog('new')}>
                <PlusIcon /> Yeni dövr
              </Button>
            </CardFooter>
          </Card>
          <PeriodTable rows={rows} selectedDate={date} onOpenDay={onOpenDay} />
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
        onDelete={onDeletePeriod}
      />
    </div>
  )
}
