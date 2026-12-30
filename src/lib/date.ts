/** Calendar dates are 'YYYY-MM-DD' strings, so they compare correctly with < and >. */
export type DateString = string

const DAY_MS = 86_400_000

const toUtc = (date: DateString) => Date.parse(`${date}T00:00:00Z`)
const fromUtc = (ms: number): DateString => new Date(ms).toISOString().slice(0, 10)

/** The calendar date a Date shows in the device's own time zone. */
export function fromLocalDate(date: Date): DateString {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

/** Midnight of that date in the device's own time zone, for the calendar. */
export function toLocalDate(date: DateString): Date {
  const [year, month, day] = date.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export const getToday = () => fromLocalDate(new Date())

export function addDays(date: DateString, days: number): DateString {
  return fromUtc(toUtc(date) + days * DAY_MS)
}

/** Number of days from start to end, counting both. */
export function countDays(start: DateString, end: DateString): number {
  return Math.round((toUtc(end) - toUtc(start)) / DAY_MS) + 1
}

/** The month of that date plus the neighbouring days a calendar page can show. */
export function getCalendarRange(date: DateString): { from: DateString; to: DateString } {
  const [year, month] = date.split('-').map(Number)
  return {
    from: addDays(fromUtc(Date.UTC(year, month - 1, 1)), -6),
    to: addDays(fromUtc(Date.UTC(year, month, 0)), 13),
  }
}

/** Last day of a one-month period: 5 Nov -> 4 Dec, 1 Nov -> 30 Nov. */
export function getMonthLaterEnd(start: DateString): DateString {
  const [year, month, day] = start.split('-').map(Number)
  const daysInNextMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate()
  return fromUtc(Date.UTC(year, month, Math.min(day, daysInNextMonth)) - DAY_MS)
}

// Written out because Chrome has no Azerbaijani date names.
const MONTHS = [
  'yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun',
  'iyul', 'avqust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr',
]

/** '2026-11-01' -> '1 noyabr' */
export function formatDay(date: DateString): string {
  const [, month, day] = date.split('-').map(Number)
  return `${day} ${MONTHS[month - 1]}`
}

/** 'Bu gün, 2 noyabr', 'Dünən, 1 noyabr' or just '31 oktyabr'. */
export function formatRelativeDay(date: DateString, today: DateString): string {
  if (date === today) return `Bu gün, ${formatDay(date)}`
  if (date === addDays(today, -1)) return `Dünən, ${formatDay(date)}`
  return formatDay(date)
}
