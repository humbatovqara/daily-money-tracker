import type { Entry, Period } from '../budget'
import type { DateString } from '../date'

export type NewEntry = Omit<Entry, 'id'>
/** Without an id a new period is created; with one, that period is changed. */
export type PeriodDraft = Omit<Period, 'id'> & { id?: string }

export interface Store {
  /** Newest first. */
  listPeriods(): Promise<Period[]>
  savePeriod(draft: PeriodDraft): Promise<void>
  /** Entries made during the period are kept. */
  deletePeriod(id: string): Promise<void>
  /** Oldest first, both dates included. */
  listEntries(from: DateString, to: DateString): Promise<Entry[]>
  addEntry(entry: NewEntry): Promise<Entry>
  deleteEntry(id: string): Promise<void>
}
