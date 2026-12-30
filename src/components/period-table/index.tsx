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
import { ErrorMessage } from '@/components/error-message'
import { LoadingMessage } from '@/components/loading-message'
import { LOAD_ERROR } from '@/lib/messages'
import { useEntries } from '@/hooks/use-entries'
import { buildDayRows } from '@/lib/budget'
import { formatDay, type DateString } from '@/lib/date'
import { styles } from './styles'
import type { PeriodTableProps } from './types'

export function PeriodTable({ store, period, today, refreshKey }: PeriodTableProps) {
  const { entries, failed, addEntry, deleteEntry } = useEntries(store, period, refreshKey)
  const [openDate, setOpenDate] = useState<DateString | null>(null)
  if (!entries) return failed ? <ErrorMessage>{LOAD_ERROR}</ErrorMessage> : <LoadingMessage />

  const rows = buildDayRows(period, entries, today).reverse()
  if (rows.length === 0) {
    return (
      <p className={styles.empty}>Bu dövr hələ başlamayıb.</p>
    )
  }

  return (
    <>
      {failed && <ErrorMessage>{LOAD_ERROR}</ErrorMessage>}
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className={styles.dayCell}>Gün</TableHead>
            <TableHead className={styles.amountCell}>Xərc</TableHead>
            <TableHead className={styles.amountCell}>Gəlir</TableHead>
            <TableHead className={styles.amountCell}>Qalıq</TableHead>
            <TableHead className={styles.amountCell}>Toplam</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow
              key={row.date}
              className={styles.row}
              onClick={() => setOpenDate(row.date)}
            >
              <TableCell className={styles.dayCell}>
                {/* The click reaches the row; the button makes it usable by keyboard. */}
                <button type="button">{formatDay(row.date)}</button>
              </TableCell>
              {[row.expense, row.income, row.left].map((amount, index) => (
                <TableCell key={index} className={styles.amountCell}>
                  <Money amount={amount} bare className={amount ? '' : styles.zero} />
                </TableCell>
              ))}
              <TableCell className={styles.totalCell}>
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
