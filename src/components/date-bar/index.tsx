import { useState } from 'react'
import { az } from 'react-day-picker/locale'
import { CalendarDaysIcon, ChevronLeftIcon, ChevronRightIcon, Undo2Icon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { addDays, formatRelativeDay, fromLocalDate, toLocalDate } from '@/lib/date'
import { styles } from './styles'
import type { DateBarProps } from './types'

export function DateBar({ date, today, isSelectable, onSelect }: DateBarProps) {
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
            <Calendar
              mode="single"
              required
              locale={az}
              className={styles.calendar}
              defaultMonth={toLocalDate(date)}
              endMonth={toLocalDate(today)}
              selected={toLocalDate(date)}
              disabled={(day) => !isSelectable(fromLocalDate(day))}
              onSelect={(day) => {
                setOpen(false)
                onSelect(fromLocalDate(day))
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
