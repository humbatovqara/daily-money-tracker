"use client"

import * as React from "react"
import { cn } from "cn"
import { DayPicker, getDefaultClassNames } from "react-day-picker"
import { Button, buttonVariants } from "@/components/ui/button"
import { ChevronLeftIcon, ChevronRightIcon, ChevronDownIcon } from "lucide-react"
import { styles } from "./styles"
import type { CalendarProps, CalendarDayButtonProps } from "./types"

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = "label",
  buttonVariant = "ghost",
  locale,
  formatters,
  components,
  ...props
}: CalendarProps) {
  const defaultClassNames = getDefaultClassNames()

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn(
        styles.root,
        String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`,
        String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`,
        className
      )}
      captionLayout={captionLayout}
      locale={locale}
      formatters={{
        formatMonthDropdown: (date) =>
          date.toLocaleString(locale?.code, { month: "short" }),
        ...formatters,
      }}
      classNames={{
        root: cn(styles.picker, defaultClassNames.root),
        months: cn(
          styles.months,
          defaultClassNames.months
        ),
        month: cn(styles.month, defaultClassNames.month),
        nav: cn(
          styles.nav,
          defaultClassNames.nav
        ),
        button_previous: cn(
          buttonVariants({ variant: buttonVariant }),
          "size-(--cell-size) p-0 select-none aria-disabled:opacity-50",
          defaultClassNames.button_previous
        ),
        button_next: cn(
          buttonVariants({ variant: buttonVariant }),
          "size-(--cell-size) p-0 select-none aria-disabled:opacity-50",
          defaultClassNames.button_next
        ),
        month_caption: cn(
          styles.monthCaption,
          defaultClassNames.month_caption
        ),
        dropdowns: cn(
          styles.dropdowns,
          defaultClassNames.dropdowns
        ),
        dropdown_root: cn(
          styles.dropdownRoot,
          defaultClassNames.dropdown_root
        ),
        dropdown: cn(
          styles.dropdown,
          defaultClassNames.dropdown
        ),
        caption_label: cn(
          styles.captionLabel,
          captionLayout === "label"
            ? "text-sm"
            : "flex items-center gap-1 rounded-(--cell-radius) text-sm [&>svg]:size-3.5 [&>svg]:text-muted-foreground",
          defaultClassNames.caption_label
        ),
        month_grid: cn(styles.monthGrid, defaultClassNames.month_grid),
        weekdays: cn(styles.weekdays, defaultClassNames.weekdays),
        weekday: cn(
          styles.weekday,
          defaultClassNames.weekday
        ),
        week: cn(styles.week, defaultClassNames.week),
        week_number_header: cn(
          styles.weekNumberHeader,
          defaultClassNames.week_number_header
        ),
        week_number: cn(
          styles.weekNumber,
          defaultClassNames.week_number
        ),
        day: cn(
          styles.day,
          props.showWeekNumber
            ? "[&:nth-child(2)[data-selected=true]_button]:rounded-l-(--cell-radius)"
            : "[&:first-child[data-selected=true]_button]:rounded-l-(--cell-radius)",
          defaultClassNames.day
        ),
        range_start: cn(
          styles.rangeStart,
          defaultClassNames.range_start
        ),
        range_middle: cn(styles.rangeMiddle, defaultClassNames.range_middle),
        range_end: cn(
          styles.rangeEnd,
          defaultClassNames.range_end
        ),
        today: cn(
          styles.today,
          defaultClassNames.today
        ),
        outside: cn(
          styles.outside,
          defaultClassNames.outside
        ),
        disabled: cn(
          styles.disabled,
          defaultClassNames.disabled
        ),
        hidden: cn(styles.hidden, defaultClassNames.hidden),
        ...classNames,
      }}
      components={{
        Root: ({ className, rootRef, ...props }) => {
          return (
            <div
              data-slot="calendar"
              ref={rootRef}
              className={cn(className)}
              {...props}
            />
          )
        },
        Chevron: ({ className, orientation, ...props }) => {
          if (orientation === "left") {
            return (
              <ChevronLeftIcon className={cn("size-4", className)} {...props} />
            )
          }

          if (orientation === "right") {
            return (
              <ChevronRightIcon className={cn("size-4", className)} {...props} />
            )
          }

          return (
            <ChevronDownIcon className={cn("size-4", className)} {...props} />
          )
        },
        DayButton: ({ ...props }) => (
          <CalendarDayButton locale={locale} {...props} />
        ),
        WeekNumber: ({ children, ...props }) => {
          return (
            <td {...props}>
              <div className="flex size-(--cell-size) items-center justify-center text-center">
                {children}
              </div>
            </td>
          )
        },
        ...components,
      }}
      {...props}
    />
  )
}

function CalendarDayButton({
  className,
  day,
  modifiers,
  locale,
  ...props
}: CalendarDayButtonProps) {
  const defaultClassNames = getDefaultClassNames()

  const ref = React.useRef<HTMLButtonElement>(null)
  React.useEffect(() => {
    if (modifiers.focused) ref.current?.focus()
  }, [modifiers.focused])

  return (
    <Button
      variant="ghost"
      size="icon"
      data-day={day.date.toLocaleDateString(locale?.code)}
      data-selected-single={
        modifiers.selected &&
        !modifiers.range_start &&
        !modifiers.range_end &&
        !modifiers.range_middle
      }
      data-range-start={modifiers.range_start}
      data-range-end={modifiers.range_end}
      data-range-middle={modifiers.range_middle}
      className={cn(
        styles.dayButton,
        defaultClassNames.day,
        className
      )}
      {...props}
    />
  )
}

export { Calendar, CalendarDayButton }
