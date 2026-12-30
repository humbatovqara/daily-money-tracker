import { styles } from './styles'
import type { ErrorMessageProps } from './types'

export function ErrorMessage({ children }: ErrorMessageProps) {
  return (
    <p role="alert" className={styles.root}>
      {children}
    </p>
  )
}
