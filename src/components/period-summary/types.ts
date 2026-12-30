import type { DayRow, Period } from '@/lib/budget'

export interface PeriodSummaryProps {
  period: Period
  /** One row per day that has passed, oldest first. */
  rows: DayRow[]
}
