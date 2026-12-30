import { useMemo, useState, type ComponentProps } from 'react'
import { az } from 'react-day-picker/locale'
import { ErrorMessage } from '@/components/error-message'
import { Calendar, CalendarDayButton } from '@/components/ui/calendar'
import { useDayBalances } from '@/hooks/use-day-balances'
import { formatRelativeDay, fromLocalDate, getCalendarRange, toLocalDate } from '@/lib/date'
import { formatAmount } from '@/lib/money'
import { styles } from './styles'
import type { DayCalendarProps } from './types'

/** Month calendar showing what was left of the limit on each day. */
export function DayCalendar({
  store,
  periods,
  date,
  today,
  refreshKey,
  isSelectable,
  onSelect,
}: DayCalendarProps) {
  // The month the user paged to; picking another day goes back to that day's month.
  const [paged, setPaged] = useState<{ date: string; month: Date } | null>(null)
  const month = paged?.date === date ? paged.month : toLocalDate(date)
  const { from, to } = getCalendarRange(fromLocalDate(month))
  const { balances, failed } = useDayBalances({ store, periods, from, to, today, refreshKey })

  const overspent = [...balances].filter(([, left]) => left < 0).map(([day]) => toLocalDate(day))
  const components = useMemo(
    () => ({
      DayButton: ({ children, ...props }: ComponentProps<typeof CalendarDayButton>) => {
        const left = balances.get(fromLocalDate(props.day.date))
        return (
          <CalendarDayButton {...props}>
            {children}
            <span className={styles.balance}>
              {left === undefined ? '\u00a0' : formatAmount(left)}
            </span>
          </CalendarDayButton>
        )
      },
    }),
    [balances],
  )

  return (
    <div className={styles.root}>
      <Calendar
        mode="single"
        required
        locale={az}
        className={styles.calendar}
        classNames={{ root: styles.fullWidth }}
        components={components}
        month={month}
        onMonthChange={(next) => setPaged({ date, month: next })}
        endMonth={toLocalDate(today)}
        selected={toLocalDate(date)}
        disabled={(day) => !isSelectable(fromLocalDate(day))}
        modifiers={{ overspent }}
        modifiersClassNames={{ overspent: styles.overspent }}
        labels={{
          labelDayButton: (day, modifiers) => {
            const left = balances.get(fromLocalDate(day))
            return [
              formatRelativeDay(fromLocalDate(day), today),
              left !== undefined && `qalıq ${formatAmount(left)}`,
              modifiers.overspent && 'limit aşılıb',
              modifiers.selected && 'seçilmiş',
            ]
              .filter(Boolean)
              .join(', ')
          },
        }}
        onSelect={(day) => onSelect(fromLocalDate(day))}
      />
      {failed ? (
        <ErrorMessage>Günlərin qalığı yüklənmədi.</ErrorMessage>
      ) : (
        <p className={styles.legend}>
          Tarixin altında günün qalığı yazılıb.{' '}
          <span className={styles.legendOverspent}>Qırmızı</span>: limit aşılıb.
        </p>
      )}
    </div>
  )
}
