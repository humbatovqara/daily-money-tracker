import { cn } from 'cn'
import { formatAmount, formatMoney } from '@/lib/money'
import { styles } from './styles'
import type { MoneyProps } from './types'

export function Money({ amount, bare, className }: MoneyProps) {
  return (
    <span className={cn(styles.root, amount < 0 && styles.negative, className)}>
      {bare ? formatAmount(amount) : formatMoney(amount)}
    </span>
  )
}
