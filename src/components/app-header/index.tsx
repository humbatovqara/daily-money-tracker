import { styles } from './styles'
import type { AppHeaderProps } from './types'

export function AppHeader({ children }: AppHeaderProps) {
  return (
    <header className={styles.root}>
      <div className={styles.content}>
        <span className={styles.brand}>
          <svg aria-hidden viewBox="0 0 24 24" className={styles.logo}>
            <rect x="4" y="12" width="4" height="8" rx="1" />
            <rect x="10" y="8" width="4" height="12" rx="1" />
            <rect x="16" y="4" width="4" height="16" rx="1" />
          </svg>
          Günlük limit
        </span>
        {children}
      </div>
    </header>
  )
}
