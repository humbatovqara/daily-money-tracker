import { useState } from 'react'
import { Trash2Icon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ErrorMessage, SAVE_ERROR } from '@/components/status-message'
import type { Entry, EntryKind } from '@/lib/budget'
import type { DateString } from '@/lib/date'
import { formatMoney, parseAmount } from '@/lib/money'
import type { NewEntry } from '@/lib/store/types'

interface DayEditorProps {
  date: DateString
  /** Entries of the whole period; only those of `date` are shown. */
  entries: Entry[]
  onAdd: (entry: NewEntry) => Promise<void>
  onDelete: (id: string) => Promise<void>
}

export function DayEditor({ date, entries, onAdd, onDelete }: DayEditorProps) {
  const [text, setText] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const dayEntries = entries.filter((e) => e.date === date).reverse()

  async function run(action: () => Promise<void>) {
    setBusy(true)
    setError('')
    try {
      await action()
    } catch {
      setError(SAVE_ERROR)
    } finally {
      setBusy(false)
    }
  }

  function add(kind: EntryKind) {
    const amount = parseAmount(text)
    if (amount === null) {
      setError('Məbləği düzgün yaz, məsələn 5 və ya 5.50')
      return
    }
    void run(async () => {
      await onAdd({ date, kind, amount })
      setText('')
    })
  }

  return (
    <div className="flex flex-col gap-4">
      <form
        className="flex flex-col gap-2"
        onSubmit={(event) => {
          event.preventDefault()
          if (!busy) add('expense')
        }}
      >
        <Input
          aria-label="Məbləğ"
          placeholder="0.00"
          inputMode="decimal"
          autoComplete="off"
          className="h-14 text-center text-2xl md:text-2xl"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
        <div className="grid grid-cols-2 gap-2">
          <Button type="submit" className="h-11" disabled={busy}>
            Xərc
          </Button>
          <Button
            type="button"
            variant="outline"
            className="h-11"
            disabled={busy}
            onClick={() => add('income')}
          >
            Gəlir
          </Button>
        </div>
        {error && <ErrorMessage>{error}</ErrorMessage>}
      </form>

      {dayEntries.length > 0 && (
        <ul className="divide-y">
          {dayEntries.map((entry) => (
            <li key={entry.id} className="flex items-center justify-between py-1 text-sm">
              <span className="text-muted-foreground">
                {entry.kind === 'expense' ? 'Xərc' : 'Gəlir'}
              </span>
              <span className="flex items-center gap-1 tabular-nums">
                {entry.kind === 'expense' ? '−' : '+'}
                {formatMoney(entry.amount)}
                <Button
                  variant="ghost"
                  className="size-10 text-muted-foreground"
                  aria-label="Sil"
                  disabled={busy}
                  onClick={() => void run(() => onDelete(entry.id))}
                >
                  <Trash2Icon />
                </Button>
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
