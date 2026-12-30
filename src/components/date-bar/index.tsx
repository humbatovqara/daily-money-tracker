import { ChevronLeftIcon, ChevronRightIcon, Undo2Icon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { addDays, formatRelativeDay } from '@/lib/date'
import { styles } from './styles'
import type { DateBarProps } from './types'

export function DateBar({ date, today, isSelectable, onSelect }: DateBarProps) {
  const previous = addDays(date, -1)
  const next = addDays(date, 1)

  return (
    <div className={styles.root}>
      <div className={styles.bar}>
        <Button
          variant="outline"
          className={styles.arrow}
          aria-label="Əvvəlki gün"
          disabled={!isSelectable(previous)}
          onClick={() => onSelect(previous)}
        >
          <ChevronLeftIcon />
        </Button>
        <h1 className={styles.title}>{formatRelativeDay(date, today)}</h1>
        <Button
          variant="outline"
          className={styles.arrow}
          aria-label="Növbəti gün"
          disabled={!isSelectable(next)}
          onClick={() => onSelect(next)}
        >
          <ChevronRightIcon />
        </Button>
      </div>

      {date !== today && (
        <Button variant="secondary" className={styles.backToToday} onClick={() => onSelect(today)}>
          <Undo2Icon /> Bu günə qayıt
        </Button>
      )}
    </div>
  )
}
