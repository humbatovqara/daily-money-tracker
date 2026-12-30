import type { ReactNode } from 'react'

export type SlideDirection = 'left' | 'right'

export interface SlideInProps {
  /** The side the content enters from; without it the content only fades in. */
  from?: SlideDirection
  className?: string
  children: ReactNode
}
