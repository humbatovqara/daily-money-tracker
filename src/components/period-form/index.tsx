import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ErrorMessage } from '@/components/error-message'
import { SAVE_ERROR } from '@/lib/messages'
import { getDailyLimit } from '@/lib/budget'
import { countDays, getMonthLaterEnd, type DateString } from '@/lib/date'
import { formatAmount, formatMoney, parseAmount } from '@/lib/money'
import { validatePeriod } from './schema'
import { styles } from './styles'
import type { PeriodFormProps } from './types'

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
    const result = validatePeriod({ id: period?.id, amountText, startDate, endDate }, periods)
    if ('error' in result) return setError(result.error)

    setBusy(true)
    setError('')
    try {
      await onSave(result.draft)
    } catch {
      setError(SAVE_ERROR)
    } finally {
      setBusy(false)
    }
  }

  return (
    <form className={styles.form} onSubmit={submit}>
      <div className={styles.field}>
        <Label htmlFor="period-amount">Xərclik pul (₼)</Label>
        <Input
          id="period-amount"
          inputMode="decimal"
          autoComplete="off"
          placeholder="600"
          className={styles.control}
          value={amountText}
          onChange={(event) => setAmountText(event.target.value)}
        />
      </div>
      <div className={styles.dates}>
        <div className={styles.dateField}>
          <Label htmlFor="period-start">Başlanğıc</Label>
          <Input
            id="period-start"
            type="date"
            required
            className={styles.control}
            value={startDate}
            onChange={(event) => changeStart(event.target.value)}
          />
        </div>
        <div className={styles.dateField}>
          <Label htmlFor="period-end">Son gün</Label>
          <Input
            id="period-end"
            type="date"
            required
            className={styles.control}
            value={endDate}
            onChange={(event) => setEndDate(event.target.value)}
          />
        </div>
      </div>
      {amount !== null && days > 0 && (
        <p className={styles.summary}>
          {days} gün · gündə {formatMoney(getDailyLimit(amount, days))}
        </p>
      )}
      {error && <ErrorMessage>{error}</ErrorMessage>}
      <Button type="submit" className={styles.control} disabled={busy}>
        Yadda saxla
      </Button>
    </form>
  )
}
