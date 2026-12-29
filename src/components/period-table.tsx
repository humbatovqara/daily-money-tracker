import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { DayEditor } from '@/components/day-editor'
import { Money } from '@/components/money'
import { ErrorMessage, LOAD_ERROR, LoadingMessage } from '@/components/status-message'
import { useEntries } from '@/hooks/use-entries'
import { buildDayRows, type Period } from '@/lib/budget'
import { formatDay, type DateString } from '@/lib/date'
import type { Store } from '@/lib/store/types'

interface PeriodTableProps {
  store: Store
  period: Period
  today: DateString
  refreshKey: number
}

export function PeriodTable({ store, period, today, refreshKey }: PeriodTableProps) {
  const { entries, failed, addEntry, deleteEntry } = useEntries(store, period, refreshKey)
  const [openDate, setOpenDate] = useState<DateString | null>(null)
  if (!entries) return failed ? <ErrorMessage>{LOAD_ERROR}</ErrorMessage> : <LoadingMessage />

  const rows = buildDayRows(period, entries, today).reverse()
  if (rows.length === 0) {
    return (
      <p className="py-12 text-center text-sm text-muted-foreground">Bu dövr hələ başlamayıb.</p>
    )
  }

  return (
    <>
      {failed && <ErrorMessage>{LOAD_ERROR}</ErrorMessage>}
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="px-1">Gün</TableHead>
            <TableHead className="px-1 text-right">Xərc</TableHead>
            <TableHead className="px-1 text-right">Gəlir</TableHead>
            <TableHead className="px-1 text-right">Qalıq</TableHead>
            <TableHead className="px-1 text-right">Toplam</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow
              key={row.date}
              className="h-11 cursor-pointer"
              onClick={() => setOpenDate(row.date)}
            >
              <TableCell className="px-1">
                {/* The click reaches the row; the button makes it usable by keyboard. */}
                <button type="button">{formatDay(row.date)}</button>
              </TableCell>
              {[row.expense, row.income, row.left].map((amount, index) => (
                <TableCell key={index} className="px-1 text-right">
                  <Money amount={amount} bare className={amount ? '' : 'text-muted-foreground'} />
                </TableCell>
              ))}
              <TableCell className="px-1 text-right font-medium">
                <Money amount={row.total} bare />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Dialog open={openDate !== null} onOpenChange={(isOpen) => !isOpen && setOpenDate(null)}>
        {openDate && (
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{formatDay(openDate)}</DialogTitle>
            </DialogHeader>
            <DayEditor
              date={openDate}
              entries={entries}
              onAdd={addEntry}
              onDelete={deleteEntry}
            />
          </DialogContent>
        )}
      </Dialog>
    </>
  )
}
