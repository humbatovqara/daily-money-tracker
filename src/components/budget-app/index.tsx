import { useState } from 'react'
import { cn } from 'cn'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { BottomNav } from '@/components/bottom-nav'
import type { AppView } from '@/components/bottom-nav/types'
import { DateBar } from '@/components/date-bar'
import { DayCalendar } from '@/components/day-calendar'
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

/** Phones show one view at a time; wide screens show all of them side by side. */
export function BudgetApp({ store }: BudgetAppProps) {
  const { today, refreshKey } = useClock()
  const { periods, failed: periodsFailed, savePeriod, deletePeriod } = usePeriods(store, refreshKey)
  const [view, setView] = useState<AppView>('day')
  // null follows today, so the screen moves on by itself at midnight
  const [pickedDate, setPickedDate] = useState<DateString | null>(null)
  // null follows the open day
  const [pickedPeriodId, setPickedPeriodId] = useState<string | null>(null)
  const [slideFrom, setSlideFrom] = useState<SlideDirection>()
  const [changes, setChanges] = useState(0)

  const date = pickedDate ?? today
  const dayPeriod = findPeriod(periods ?? [], date)
  const tablePeriod = periods?.find((p) => p.id === pickedPeriodId) ?? dayPeriod ?? periods?.[0]
  const samePeriod = tablePeriod?.id === dayPeriod?.id

  const day = useEntries(store, dayPeriod, refreshKey)
  const other = useEntries(store, samePeriod ? undefined : tablePeriod, refreshKey)
  const tableEntries = samePeriod ? day.entries : other.entries

  if (!periods) {
    return periodsFailed ? <ErrorMessage>{LOAD_ERROR}</ErrorMessage> : <LoadingMessage />
  }

  const newPeriodForm = (
    <Card>
      <CardHeader>
        <CardTitle>Yeni dövr başlat</CardTitle>
      </CardHeader>
      <CardContent>
        <PeriodForm periods={periods} defaultStart={today} onSave={savePeriod} />
      </CardContent>
    </Card>
  )
  if (!tablePeriod) return <div className={styles.firstPeriod}>{newPeriodForm}</div>

  const isSelectable = (candidate: DateString) =>
    candidate === today || (candidate < today && findPeriod(periods, candidate) !== undefined)

  function openView(next: AppView) {
    // Tapping "Gün" while it is open goes back to today.
    if (next === 'day' && view === 'day') setPickedDate(null)
    setSlideFrom(undefined)
    setView(next)
    window.scrollTo(0, 0)
  }

  function openDay(next: DateString) {
    setSlideFrom(next < date ? 'left' : 'right')
    setPickedDate(next === today ? null : next)
    setPickedPeriodId(null)
    setView('day')
    window.scrollTo(0, 0)
  }

  /** Runs a change to the entries, then lets the calendar load its numbers again. */
  const tracked =
    <T,>(change: (value: T) => Promise<void>) =>
    async (value: T) => {
      await change(value)
      setChanges((count) => count + 1)
    }

  const sectionClass = (section: AppView) =>
    cn(styles.section, styles[section], section !== view && styles.hiddenOnPhone)

  return (
    <>
      <div className={styles.root}>
        {(day.failed || other.failed || periodsFailed) && (
          <div className={styles.error}>
            <ErrorMessage>{LOAD_ERROR}</ErrorMessage>
          </div>
        )}

        <section aria-label="Təqvim" className={sectionClass('calendar')}>
          <SlideIn>
            <DayCalendar
              store={store}
              periods={periods}
              date={date}
              today={today}
              refreshKey={`${refreshKey}-${changes}`}
              isSelectable={isSelectable}
              onSelect={openDay}
            />
          </SlideIn>
        </section>

        <section aria-label="Gün" className={sectionClass('day')}>
          <DateBar date={date} today={today} isSelectable={isSelectable} onSelect={openDay} />
          {dayPeriod && !day.entries && !day.failed && <LoadingMessage />}
          {dayPeriod && day.entries && (
            <SlideIn key={date} from={slideFrom}>
              <DayView
                period={dayPeriod}
                entries={day.entries}
                date={date}
                today={today}
                onAdd={tracked(day.addEntry)}
                onDelete={tracked(day.deleteEntry)}
              />
            </SlideIn>
          )}
          {!dayPeriod && <SlideIn from={slideFrom}>{newPeriodForm}</SlideIn>}
        </section>

        <section aria-label="Cədvəl" className={sectionClass('table')}>
          <PeriodsView
            periods={periods}
            period={tablePeriod}
            entries={tableEntries}
            date={date}
            today={today}
            onSelectPeriod={setPickedPeriodId}
            onSavePeriod={savePeriod}
            onDeletePeriod={deletePeriod}
            onOpenDay={openDay}
          />
        </section>
      </div>
      <BottomNav view={view} onChange={openView} />
    </>
  )
}
