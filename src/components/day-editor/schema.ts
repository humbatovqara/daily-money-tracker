import type { EntryKind } from '@/lib/budget'
import type { DateString } from '@/lib/date'
import { parseAmount } from '@/lib/money'
import type { NewEntry } from '@/lib/store/types'

interface EntryValues {
  text: string
  date: DateString
  kind: EntryKind
}

export function validateEntry(values: EntryValues): { entry: NewEntry } | { error: string } {
  const { text, date, kind } = values
  const amount = parseAmount(text)
  if (amount === null) return { error: 'Məbləği düzgün yaz, məsələn 5 və ya 5.50' }
  return { entry: { date, kind, amount } }
}
