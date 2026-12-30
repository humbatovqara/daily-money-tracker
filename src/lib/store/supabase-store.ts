import type { SupabaseClient } from '@supabase/supabase-js'
import type { Store } from './types'

const PERIOD_COLUMNS = 'id, startDate:start_date, endDate:end_date, amount'
const ENTRY_COLUMNS = 'id, date, kind, amount'

/** Row level security limits every query to the signed-in user's own rows. */
export function createSupabaseStore(client: SupabaseClient): Store {
  return {
    async listPeriods() {
      const { data } = await client
        .from('periods')
        .select(PERIOD_COLUMNS)
        .order('start_date', { ascending: false })
        .throwOnError()
      return data
    },
    async savePeriod({ id, startDate, endDate, amount }) {
      const row = { start_date: startDate, end_date: endDate, amount }
      const periods = client.from('periods')
      await (id ? periods.update(row).eq('id', id) : periods.insert(row)).throwOnError()
    },
    async deletePeriod(id) {
      await client.from('periods').delete().eq('id', id).throwOnError()
    },
    async listEntries(from, to) {
      const { data } = await client
        .from('entries')
        .select(ENTRY_COLUMNS)
        .gte('date', from)
        .lte('date', to)
        .order('created_at')
        .throwOnError()
      return data
    },
    async addEntry(entry) {
      const { data } = await client
        .from('entries')
        .insert(entry)
        .select(ENTRY_COLUMNS)
        .single()
        .throwOnError()
      return data
    },
    async deleteEntry(id) {
      await client.from('entries').delete().eq('id', id).throwOnError()
    },
  }
}
