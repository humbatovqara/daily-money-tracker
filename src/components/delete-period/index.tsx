import { useState } from 'react'
import { Trash2Icon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ErrorMessage } from '@/components/error-message'
import { SAVE_ERROR } from '@/lib/messages'
import { styles } from './styles'
import type { DeletePeriodProps } from './types'

/** Delete button that asks once more before it deletes. */
export function DeletePeriod({ onDelete }: DeletePeriodProps) {
  const [confirming, setConfirming] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function confirm() {
    setBusy(true)
    setError('')
    try {
      await onDelete()
    } catch {
      setError(SAVE_ERROR)
      setBusy(false)
    }
  }

  if (!confirming) {
    return (
      <Button variant="destructive" className={styles.button} onClick={() => setConfirming(true)}>
        <Trash2Icon /> Dövrü sil
      </Button>
    )
  }

  return (
    <div role="group" aria-label="Silməni təsdiqlə" className={styles.confirm}>
      <p className={styles.text}>
        Dövr silinsin? Bu tarixlərə yazdığın xərc və gəlirlər bazada qalır: həmin günlər üçün yeni
        dövr yaratsan, yenidən görünəcək.
      </p>
      {error && <ErrorMessage>{error}</ErrorMessage>}
      <div className={styles.actions}>
        <Button
          variant="outline"
          className={styles.button}
          disabled={busy}
          onClick={() => setConfirming(false)}
        >
          Ləğv et
        </Button>
        <Button
          variant="destructive"
          className={styles.button}
          disabled={busy}
          onClick={() => void confirm()}
        >
          Bəli, sil
        </Button>
      </div>
    </div>
  )
}
