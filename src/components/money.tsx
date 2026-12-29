import { cn } from 'cn'
import { formatAmount, formatMoney, type Qepik } from '@/lib/money'

interface MoneyProps {
  amount: Qepik
  /** Leave out the ₼ sign, for table cells. */
  bare?: boolean
  className?: string
}

export function Money({ amount, bare, className }: MoneyProps) {
  return (
    <span className={cn('tabular-nums', amount < 0 && 'text-destructive', className)}>
      {bare ? formatAmount(amount) : formatMoney(amount)}
    </span>
  )
}
