import { useEffect, useState } from 'react'
import { getToday } from '@/lib/date'

/**
 * `today` changes at midnight. `refreshKey` changes whenever the app comes back
 * to the foreground, so entries added on another device get loaded.
 */
export function useClock() {
  const [today, setToday] = useState(() => getToday())
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    const updateToday = () => setToday(getToday())
    const onVisible = () => {
      if (document.visibilityState !== 'visible') return
      updateToday()
      setRefreshKey((key) => key + 1)
    }
    const timer = setInterval(updateToday, 30_000)
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [])

  return { today, refreshKey }
}
