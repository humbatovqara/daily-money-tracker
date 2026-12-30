import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { DateBar } from '@/components/date-bar'
import { DayView } from '@/components/day-view'
import { ErrorMessage } from '@/components/error-message'
import { LoadingMessage } from '@/components/loading-message'
import { PeriodForm } from '@/components/period-form'
import { PeriodsView } from '@/components/periods-view'
import { SlideIn } from '@/components/slide-in'
import type { SlideDirection } from '@/components/slide-in/types'
import { useClock } from '@/hooks/use-clock'
import { useEntries } from '@/hooks/use-entries'
import { usePeriods } from '@/hooks/use-periods'
import { findPeriod } from '@/lib/budget'
import type { DateString } from '@/lib/date'
import { LOAD_ERROR } from '@/lib/messages'
import { styles } from './styles'
import type { BudgetAppProps } from './types'

export function BudgetApp({ store }: BudgetAppProps) {
  const { today, refreshKey } = useClock()
  const { periods, failed: periodsFailed, savePeriod } = usePeriods(store, refreshKey)
  // null follows today, so the screen moves on by itself at midnight
  const [pickedDate, setPickedDate] = useState<DateString | null>(null)
  // set while the table is open
  const [tablePeriodId, setTablePeriodId] = useState<string | null>(null)
  const [slideFrom, setSlideFrom] = useState<SlideDirection>()

  const date = pickedDate ?? today
  const dayPeriod = findPeriod(periods ?? [], date)
  const tablePeriod = periods?.find((p) => p.id === tablePeriodId)
  const { entries, failed, addEntry, deleteEntry } = useEntries(
    store,
    tablePeriod ?? dayPeriod,
    refreshKey,
  )

  if (!periods) {
    return periodsFailed ? <ErrorMessage>{LOAD_ERROR}</ErrorMessage> : <LoadingMessage />
  }

  function openDay(next: DateString, from: SlideDirection) {
    setSlideFrom(from)
    setPickedDate(next === today ? null : next)
    closeTable()
  }

  function closeTable() {
    setTablePeriodId(null)
    window.scrollTo(0, 0)
  }

  function openTable(id: string) {
    setSlideFrom('right')
    setTablePeriodId(id)
    window.scrollTo(0, 0)
  }

  const error = (failed || periodsFailed) && <ErrorMessage>{LOAD_ERROR}</ErrorMessage>

  if (tablePeriod) {
    return (
      <SlideIn key="table" from="right" className={styles.root}>
        {error}
        <PeriodsView
          periods={periods}
          period={tablePeriod}
          entries={entries}
          today={today}
          onSelectPeriod={setTablePeriodId}
          onSavePeriod={savePeriod}
          onOpenDay={(day) => openDay(day, 'left')}
          onBack={() => {
            setSlideFrom('left')
            closeTable()
          }}
        />
      </SlideIn>
    )
  }

  return (
    <div className={styles.root}>
      {periods.length > 0 && (
        <DateBar
          store={store}
          periods={periods}
          date={date}
          today={today}
          isSelectable={(day) =>
            day === today || (day < today && findPeriod(periods, day) !== undefined)
          }
          onSelect={(day) => openDay(day, day < date ? 'left' : 'right')}
        />
      )}
      {error}

      {dayPeriod && !entries && !failed && <LoadingMessage />}
      {dayPeriod && entries && (
        <SlideIn key={date} from={slideFrom}>
          <DayView
            period={dayPeriod}
            entries={entries}
            date={date}
            today={today}
            onAdd={addEntry}
            onDelete={deleteEntry}
            onOpenTable={() => openTable(dayPeriod.id)}
          />
        </SlideIn>
      )}

      {!dayPeriod && (
        <SlideIn key="new-period" from={slideFrom} className={styles.root}>
          <Card>
            <CardHeader>
              <CardTitle>Yeni dövr başlat</CardTitle>
            </CardHeader>
            <CardContent>
              <PeriodForm periods={periods} defaultStart={today} onSave={savePeriod} />
            </CardContent>
          </Card>
          {periods.length > 0 && (
            <Button
              variant="outline"
              className={styles.pastPeriods}
              onClick={() => openTable(periods[0].id)}
            >
              Əvvəlki dövrlərin cədvəli
            </Button>
          )}
        </SlideIn>
      )}
    </div>
  )
}
