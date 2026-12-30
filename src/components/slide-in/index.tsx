import { cn } from 'cn'
import { styles } from './styles'
import type { SlideInProps } from './types'

/** Plays a short entrance animation. Give it a new `key` to play it again. */
export function SlideIn({ from, className, children }: SlideInProps) {
  return <div className={cn(styles.root, from && styles[from], className)}>{children}</div>
}
