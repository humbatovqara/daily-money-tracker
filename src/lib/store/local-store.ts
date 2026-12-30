import type { Entry, Period } from '../budget'
import type { Store } from './types'

interface Data {
  periods: Period[]
  entries: Entry[]
}

const KEY = 'daily-money-tracker'

function read(): Data {
  const saved = localStorage.getItem(KEY)
  return saved ? JSON.parse(saved) : { periods: [], entries: [] }
}

function update(change: (data: Data) => void) {
  const data = read()
  change(data)
  localStorage.setItem(KEY, JSON.stringify(data))
}

/** Keeps data in this browser. Used to try the app before Supabase is set up. */
export const localStore: Store = {
  async listPeriods() {
    return read().periods.sort((a, b) => b.startDate.localeCompare(a.startDate))
  },
  async savePeriod(draft) {
    const period = { ...draft, id: draft.id ?? crypto.randomUUID() }
    update((data) => {
      data.periods = [...data.periods.filter((p) => p.id !== period.id), period]
    })
  },
  async deletePeriod(id) {
    update((data) => {
      data.periods = data.periods.filter((p) => p.id !== id)
    })
  },
  async listEntries(from, to) {
    return read().entries.filter((e) => from <= e.date && e.date <= to)
  },
  async addEntry(newEntry) {
    const entry = { ...newEntry, id: crypto.randomUUID() }
    update((data) => data.entries.push(entry))
    return entry
  },
  async deleteEntry(id) {
    update((data) => {
      data.entries = data.entries.filter((e) => e.id !== id)
    })
  },
}
