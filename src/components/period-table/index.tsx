import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Money } from '@/components/money'
import { formatDay } from '@/lib/date'
import { styles } from './styles'
import type { PeriodTableProps } from './types'

export function PeriodTable({ rows, selectedDate, onOpenDay }: PeriodTableProps) {
  if (rows.length === 0) {
    return <p className={styles.empty}>Bu dövr hələ başlamayıb.</p>
  }

  return (
    <div className={styles.root}>
      <Table>
        <TableHeader className={styles.header}>
          <TableRow>
            <TableHead className={styles.dayCell}>Gün</TableHead>
            <TableHead className={styles.amountCell}>Xərc</TableHead>
            <TableHead className={styles.amountCell}>Gəlir</TableHead>
            <TableHead className={styles.amountCell}>Qalıq</TableHead>
            <TableHead className={styles.amountCell}>Toplam</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.toReversed().map((row) => (
            <TableRow
              key={row.date}
              className={styles.row}
              data-state={row.date === selectedDate ? 'selected' : undefined}
              onClick={() => onOpenDay(row.date)}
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
    </div>
  )
}
