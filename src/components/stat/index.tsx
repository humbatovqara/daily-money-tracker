import { Money } from '@/components/money'
import { styles } from './styles'
import type { StatProps } from './types'

export function Stat({ label, amount }: StatProps) {
  return (
    <div className={styles.root}>
      <span className={styles.label}>{label}</span>
      <Money amount={amount} className={styles.amount} />
    </div>
  )
}
