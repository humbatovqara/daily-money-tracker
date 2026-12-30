import { Card, CardContent } from '@/components/ui/card'
import { DayEditor } from '@/components/day-editor'
import { Money } from '@/components/money'
import { Stat } from '@/components/stat'
import { buildDayRows } from '@/lib/budget'
import { styles } from './styles'
import type { DayViewProps } from './types'

/** Everything about one day. The total covers the period up to that day. */
export function DayView({ period, entries, date, today, onAdd, onDelete }: DayViewProps) {
  const row = buildDayRows(period, entries, date).at(-1)
  if (!row) return null

  return (
    <div className={styles.root}>
      <div className={styles.summary}>
        <section className={styles.hero}>
          <h2 className={styles.caption}>{date === today ? 'Bu gün qalan' : 'Günün qalığı'}</h2>
          <Money amount={row.left} className={styles.left} />
          <p className={styles.caption}>
            Limit <Money amount={row.limit} />
          </p>
        </section>
        <Card>
          <CardContent className={styles.stats}>
            <Stat label="Xərc" amount={row.expense} />
            <Stat label="Gəlir" amount={row.income} />
            <Stat label="Toplam qalıq" amount={row.total} />
          </CardContent>
        </Card>
      </div>

      <DayEditor date={date} entries={entries} onAdd={onAdd} onDelete={onDelete} />
    </div>
  )
}
