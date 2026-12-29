import { Card, CardContent } from '@/components/ui/card'
import { DayEditor } from '@/components/day-editor'
import { Money } from '@/components/money'
import { ErrorMessage, LOAD_ERROR, LoadingMessage } from '@/components/status-message'
import { useEntries } from '@/hooks/use-entries'
import { buildDayRows, type Period } from '@/lib/budget'
import { formatDay, type DateString } from '@/lib/date'
import type { Store } from '@/lib/store/types'

interface TodayViewProps {
  store: Store
  period: Period
  today: DateString
  refreshKey: number
}

export function TodayView({ store, period, today, refreshKey }: TodayViewProps) {
  const { entries, failed, addEntry, deleteEntry } = useEntries(store, period, refreshKey)
  const row = entries && buildDayRows(period, entries, today).at(-1)
  if (!entries || !row) {
    return failed ? <ErrorMessage>{LOAD_ERROR}</ErrorMessage> : <LoadingMessage />
  }

  return (
    <div className="flex flex-col gap-6">
      {failed && <ErrorMessage>{LOAD_ERROR}</ErrorMessage>}
      <section className="flex flex-col items-center gap-1 pt-4">
        <h1 className="text-sm text-muted-foreground">{formatDay(today)} · bu gün qalan</h1>
        <Money amount={row.left} className="text-5xl font-semibold tracking-tight" />
        <p className="text-sm text-muted-foreground">
          Limit <Money amount={row.limit} />
        </p>
      </section>

      <Card>
        <CardContent className="grid grid-cols-3 text-center">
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

function Stat({ label, amount }: { label: string; amount: number }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-xs text-muted-foreground">{label}</span>
      <Money amount={amount} className="font-medium" />
    </div>
  )
}
