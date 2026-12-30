import { findOverlap, type Period } from '@/lib/budget'
import { countDays, formatDay, type DateString } from '@/lib/date'
import { parseAmount } from '@/lib/money'
import type { PeriodDraft } from '@/lib/store/types'

interface PeriodValues {
  /** Set when an existing period is being changed. */
  id?: string
  amountText: string
  startDate: DateString
  endDate: DateString
}

export function validatePeriod(
  { id, amountText, startDate, endDate }: PeriodValues,
  periods: Period[],
): { draft: PeriodDraft } | { error: string } {
  const amount = parseAmount(amountText)
  if (amount === null) return { error: 'Məbləği düzgün yaz, məsələn 600' }
  if (!startDate || !endDate || countDays(startDate, endDate) < 1) {
    return { error: 'Son tarix başlanğıcdan əvvəl ola bilməz' }
  }

  const draft = { id, startDate, endDate, amount }
  const overlap = findOverlap(periods, draft)
  if (overlap) {
    const range = `${formatDay(overlap.startDate)} – ${formatDay(overlap.endDate)}`
    return { error: `Bu tarixlər başqa dövrlə üst-üstə düşür: ${range}` }
  }
  return { draft }
}
