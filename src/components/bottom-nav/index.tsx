import { CalendarDaysIcon, Table2Icon, WalletIcon } from 'lucide-react'
import { cn } from 'cn'
import { styles } from './styles'
import type { BottomNavProps } from './types'

const ITEMS = [
  { view: 'day', label: 'Gün', Icon: WalletIcon },
  { view: 'calendar', label: 'Təqvim', Icon: CalendarDaysIcon },
  { view: 'table', label: 'Cədvəl', Icon: Table2Icon },
] as const

/** Phone navigation. Wide screens show all three views at once instead. */
export function BottomNav({ view, onChange }: BottomNavProps) {
  return (
    <nav aria-label="Əsas menyu" className={styles.root}>
      <div className={styles.items}>
        {ITEMS.map((item) => (
          <button
            key={item.view}
            type="button"
            aria-current={item.view === view ? 'page' : undefined}
            className={cn(styles.item, item.view === view && styles.active)}
            onClick={() => onChange(item.view)}
          >
            <item.Icon className={styles.icon} />
            {item.label}
          </button>
        ))}
      </div>
    </nav>
  )
}
