import { useState } from 'react'
import { CalendarDaysIcon, ChevronLeftIcon, ChevronRightIcon, Undo2Icon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { DayCalendar } from '@/components/day-calendar'
import { addDays, formatRelativeDay } from '@/lib/date'
import { styles } from './styles'
import type { DateBarProps } from './types'

export function DateBar(props: DateBarProps) {
  const { date, today, isSelectable, onSelect } = props
  const [open, setOpen] = useState(false)
  const previous = addDays(date, -1)
  const next = addDays(date, 1)

  return (
    <div className={styles.root}>
      <div className={styles.bar}>
        <Button
          variant="ghost"
          className={styles.arrow}
          aria-label="Əvvəlki gün"
          disabled={!isSelectable(previous)}
          onClick={() => onSelect(previous)}
        >
          <ChevronLeftIcon />
        </Button>

        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger render={<Button variant="outline" className={styles.trigger} />}>
            <CalendarDaysIcon /> {formatRelativeDay(date, today)}
          </PopoverTrigger>
          <PopoverContent className={styles.popover}>
            <DayCalendar
              {...props}
              onSelect={(day) => {
                setOpen(false)
                onSelect(day)
              }}
            />
          </PopoverContent>
        </Popover>

        <Button
          variant="ghost"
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
