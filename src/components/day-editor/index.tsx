import { useState } from 'react'
import { Trash2Icon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ErrorMessage } from '@/components/error-message'
import { SAVE_ERROR } from '@/lib/messages'
import type { EntryKind } from '@/lib/budget'
import { formatMoney } from '@/lib/money'
import { validateEntry } from './schema'
import { styles } from './styles'
import type { DayEditorProps } from './types'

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
    const result = validateEntry({ text, date, kind })
    if ('error' in result) return setError(result.error)
    void run(async () => {
      await onAdd(result.entry)
      setText('')
    })
  }

  return (
    <div className={styles.root}>
      <form
        className={styles.form}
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
          className={styles.amountInput}
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
        <div className={styles.actions}>
          <Button type="submit" className={styles.button} disabled={busy}>
            Xərc
          </Button>
          <Button
            type="button"
            variant="outline"
            className={styles.button}
            disabled={busy}
            onClick={() => add('income')}
          >
            Gəlir
          </Button>
        </div>
        {error && <ErrorMessage>{error}</ErrorMessage>}
      </form>

      {dayEntries.length > 0 && (
        <ul className={styles.list}>
          {dayEntries.map((entry) => (
            <li key={entry.id} className={styles.entry}>
              <span className={styles.entryKind}>
                {entry.kind === 'expense' ? 'Xərc' : 'Gəlir'}
              </span>
              <span className={styles.entryAmount}>
                {entry.kind === 'expense' ? '−' : '+'}
                {formatMoney(entry.amount)}
                <Button
                  variant="ghost"
                  className={styles.deleteButton}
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
