import { Stat } from '@/components/stat'
import { countDays } from '@/lib/date'
import { styles } from './styles'
import type { PeriodSummaryProps } from './types'

/** Totals of a period so far and how many of its days have passed. */
export function PeriodSummary({ period, rows }: PeriodSummaryProps) {
  const days = countDays(period.startDate, period.endDate)
  const expense = rows.reduce((sum, row) => sum + row.expense, 0)
  const income = rows.reduce((sum, row) => sum + row.income, 0)

  return (
    <div className={styles.root}>
      <div className={styles.stats}>
        <Stat label="Xərclik pul" amount={period.amount} />
        <Stat label="Xərc" amount={expense} />
        <Stat label="Gəlir" amount={income} />
        <Stat label="Toplam qalıq" amount={rows.at(-1)?.total ?? 0} />
      </div>
      <div className={styles.progress}>
        <div aria-hidden className={styles.track}>
          <div className={styles.fill} style={{ width: `${(rows.length / days) * 100}%` }} />
        </div>
        <span className={styles.days}>
          Gün {rows.length} / {days}
        </span>
      </div>
    </div>
  )
}
