import * as React from "react"
import { DayPicker, type DayButton, type Locale } from "react-day-picker"
import { Button } from "@/components/ui/button"

export type CalendarProps = React.ComponentProps<typeof DayPicker> & {
  buttonVariant?: React.ComponentProps<typeof Button>["variant"]
}

export type CalendarDayButtonProps = React.ComponentProps<typeof DayButton> & { locale?: Partial<Locale> }
