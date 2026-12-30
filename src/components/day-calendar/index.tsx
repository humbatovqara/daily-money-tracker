import { useState } from 'react'
import { az } from 'react-day-picker/locale'
import { ErrorMessage } from '@/components/error-message'
import { Calendar } from '@/components/ui/calendar'
import { useOverspentDays } from '@/hooks/use-overspent-days'
import { formatRelativeDay, fromLocalDate, getCalendarRange, toLocalDate } from '@/lib/date'
import { styles } from './styles'
import type { DayCalendarProps } from './types'

/** Month calendar for picking a day; days over the limit are red. */
export function DayCalendar({
  store,
  periods,
  date,
  today,
  isSelectable,
  onSelect,
}: DayCalendarProps) {
  const [month, setMonth] = useState(() => toLocalDate(date))
  const { from, to } = getCalendarRange(fromLocalDate(month))
  const overspent = useOverspentDays(store, periods, from, to, today)

  return (
    <>
      <Calendar
        mode="single"
        required
        locale={az}
        className={styles.calendar}
        month={month}
        onMonthChange={setMonth}
        endMonth={toLocalDate(today)}
        selected={toLocalDate(date)}
        disabled={(day) => !isSelectable(fromLocalDate(day))}
        modifiers={{ overspent: overspent.days.map(toLocalDate) }}
        modifiersClassNames={{ overspent: styles.overspent }}
        labels={{
          labelDayButton: (day, modifiers) =>
            [
              formatRelativeDay(fromLocalDate(day), today),
              modifiers.overspent && 'limit aşılıb',
              modifiers.selected && 'seçilmiş',
            ]
              .filter(Boolean)
              .join(', '),
        }}
        onSelect={(day) => onSelect(fromLocalDate(day))}
      />
      {overspent.failed && <ErrorMessage>Limiti aşan günlər yüklənmədi.</ErrorMessage>}
    </>
  )
}
