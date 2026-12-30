import { Card, CardContent } from '@/components/ui/card'
import { DayEditor } from '@/components/day-editor'
import { Money } from '@/components/money'
import { ErrorMessage } from '@/components/error-message'
import { LoadingMessage } from '@/components/loading-message'
import { LOAD_ERROR } from '@/lib/messages'
import { Stat } from '@/components/stat'
import { useEntries } from '@/hooks/use-entries'
import { buildDayRows } from '@/lib/budget'
import { formatDay } from '@/lib/date'
import { styles } from './styles'
import type { TodayViewProps } from './types'

export function TodayView({ store, period, today, refreshKey }: TodayViewProps) {
  const { entries, failed, addEntry, deleteEntry } = useEntries(store, period, refreshKey)
  const row = entries && buildDayRows(period, entries, today).at(-1)
  if (!entries || !row) {
    return failed ? <ErrorMessage>{LOAD_ERROR}</ErrorMessage> : <LoadingMessage />
  }

  return (
    <div className={styles.root}>
      {failed && <ErrorMessage>{LOAD_ERROR}</ErrorMessage>}
      <section className={styles.hero}>
        <h1 className={styles.caption}>{formatDay(today)} · bu gün qalan</h1>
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

      <DayEditor
        key={today}
        date={today}
        entries={entries}
        onAdd={addEntry}
        onDelete={deleteEntry}
      />
    </div>
  )
}
