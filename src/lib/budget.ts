import { addDays, countDays, type DateString } from './date'
import type { Qepik } from './money'

export type EntryKind = 'expense' | 'income'

export interface Entry {
  id: string
  date: DateString
  kind: EntryKind
  amount: Qepik
}

/** From one salary to the next. Both dates are included. */
export interface Period {
  id: string
  startDate: DateString
  endDate: DateString
  amount: Qepik
}

export interface DayRow {
  date: DateString
  limit: Qepik
  expense: Qepik
  income: Qepik
  /** limit - expense + income; negative when overspent */
  left: Qepik
  /** sum of `left` from the start of the period up to this day */
  total: Qepik
}

export function getDailyLimit(amount: Qepik, days: number): Qepik {
  return Math.floor(amount / days)
}

/**
 * One row per day from the start of the period up to today (or to its end).
 * When the amount does not divide evenly, some days get one extra qəpik,
 * so the limits always add up to exactly the period's amount.
 */
export function buildDayRows(period: Period, entries: Entry[], today: DateString): DayRow[] {
  const sums = new Map<DateString, { expense: Qepik; income: Qepik }>()
  for (const entry of entries) {
    const sum = sums.get(entry.date) ?? { expense: 0, income: 0 }
    sum[entry.kind] += entry.amount
    sums.set(entry.date, sum)
  }

  const days = countDays(period.startDate, period.endDate)
  const allowanceThrough = (day: number) => Math.floor((period.amount * day) / days)

  const rows: DayRow[] = []
  let total = 0
  for (let day = 1; day <= days; day++) {
    const date = addDays(period.startDate, day - 1)
    if (date > today) break
    const { expense, income } = sums.get(date) ?? { expense: 0, income: 0 }
    const limit = allowanceThrough(day) - allowanceThrough(day - 1)
    const left = limit - expense + income
    total += left
    rows.push({ date, limit, expense, income, left, total })
  }
  return rows
}

/** What was left of the limit on each past day of a range, across periods. */
export function getDayBalances(
  periods: Period[],
  entries: Entry[],
  { from, to, today }: { from: DateString; to: DateString; today: DateString },
): Map<DateString, Qepik> {
  const rows = periods.flatMap((period) => buildDayRows(period, entries, today))
  return new Map(
    rows.filter((row) => from <= row.date && row.date <= to).map((row) => [row.date, row.left]),
  )
}

export function findPeriod(periods: Period[], date: DateString): Period | undefined {
  return periods.find((p) => p.startDate <= date && date <= p.endDate)
}

export function findOverlap(periods: Period[], draft: Omit<Period, 'id'> & { id?: string }) {
  return periods.find(
    (p) => p.id !== draft.id && p.startDate <= draft.endDate && draft.startDate <= p.endDate,
  )
}
