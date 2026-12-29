import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ErrorMessage, SAVE_ERROR } from '@/components/status-message'
import { findOverlap, getDailyLimit, type Period } from '@/lib/budget'
import { countDays, formatDay, getMonthLaterEnd, type DateString } from '@/lib/date'
import { formatAmount, formatMoney, parseAmount } from '@/lib/money'
import type { PeriodDraft } from '@/lib/store/types'

interface PeriodFormProps {
  periods: Period[]
  /** The period to change; without it the form creates a new one. */
  period?: Period
  defaultStart: DateString
  onSave: (draft: PeriodDraft) => Promise<void>
}

export function PeriodForm({ periods, period, defaultStart, onSave }: PeriodFormProps) {
  const [amountText, setAmountText] = useState(period ? formatAmount(period.amount) : '')
  const [startDate, setStartDate] = useState(period?.startDate ?? defaultStart)
  const [endDate, setEndDate] = useState(period?.endDate ?? getMonthLaterEnd(defaultStart))
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const amount = parseAmount(amountText)
  const days = startDate && endDate ? countDays(startDate, endDate) : 0

  function changeStart(date: DateString) {
    setStartDate(date)
    if (date && !period) setEndDate(getMonthLaterEnd(date))
  }

  async function submit(event: FormEvent) {
    event.preventDefault()
    if (amount === null) return setError('Məbləği düzgün yaz, məsələn 600')
    if (days < 1) return setError('Son tarix başlanğıcdan əvvəl ola bilməz')

    const draft = { id: period?.id, startDate, endDate, amount }
    const overlap = findOverlap(periods, draft)
    if (overlap) {
      const range = `${formatDay(overlap.startDate)} – ${formatDay(overlap.endDate)}`
      return setError(`Bu tarixlər başqa dövrlə üst-üstə düşür: ${range}`)
    }

    setBusy(true)
    setError('')
    try {
      await onSave(draft)
    } catch {
      setError(SAVE_ERROR)
    } finally {
      setBusy(false)
    }
  }

  return (
    <form className="flex flex-col gap-4" onSubmit={submit}>
      <div className="flex flex-col gap-2">
        <Label htmlFor="period-amount">Xərclik pul (₼)</Label>
        <Input
          id="period-amount"
          inputMode="decimal"
          autoComplete="off"
          placeholder="600"
          className="h-11"
          value={amountText}
          onChange={(event) => setAmountText(event.target.value)}
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="flex min-w-0 flex-col gap-2">
          <Label htmlFor="period-start">Başlanğıc</Label>
          <Input
            id="period-start"
            type="date"
            required
            className="h-11"
            value={startDate}
            onChange={(event) => changeStart(event.target.value)}
          />
        </div>
        <div className="flex min-w-0 flex-col gap-2">
          <Label htmlFor="period-end">Son gün</Label>
          <Input
            id="period-end"
            type="date"
            required
            className="h-11"
            value={endDate}
            onChange={(event) => setEndDate(event.target.value)}
          />
        </div>
      </div>
      {amount !== null && days > 0 && (
        <p className="text-center text-sm text-muted-foreground">
          {days} gün · gündə {formatMoney(getDailyLimit(amount, days))}
        </p>
      )}
      {error && <ErrorMessage>{error}</ErrorMessage>}
      <Button type="submit" className="h-11" disabled={busy}>
        Yadda saxla
      </Button>
    </form>
  )
}
