import { ChevronRightIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { DayEditor } from '@/components/day-editor'
import { Money } from '@/components/money'
import { Stat } from '@/components/stat'
import { buildDayRows } from '@/lib/budget'
import { formatDay } from '@/lib/date'
import { styles } from './styles'
import type { DayViewProps } from './types'

/** Everything about one day. The total covers the period up to that day. */
export function DayView({
  period,
  entries,
  date,
  today,
  onAdd,
  onDelete,
  onOpenTable,
}: DayViewProps) {
  const row = buildDayRows(period, entries, date).at(-1)
  if (!row) return null

  return (
    <div className={styles.root}>
      <section className={styles.hero}>
        <h1 className={styles.caption}>{date === today ? 'Bu gün qalan' : 'Günün qalığı'}</h1>
        <Money amount={row.left} className={styles.left} />
        <p className={styles.caption}>
          Limit <Money amount={row.limit} />
        </p>
      </section>

      <Card className={styles.card}>
        <CardContent className={styles.stats}>
          <Stat label="Xərc" amount={row.expense} />
          <Stat label="Gəlir" amount={row.income} />
          <Stat label="Toplam qalıq" amount={row.total} />
        </CardContent>
        <CardFooter className={styles.footer}>
          <Button variant="ghost" className={styles.tableButton} onClick={onOpenTable}>
            <span className={styles.period}>
              {formatDay(period.startDate)} – {formatDay(period.endDate)}
            </span>
            <span className={styles.tableLink}>
              Cədvəl <ChevronRightIcon />
            </span>
          </Button>
        </CardFooter>
      </Card>

      <DayEditor date={date} entries={entries} onAdd={onAdd} onDelete={onDelete} />
    </div>
  )
}
