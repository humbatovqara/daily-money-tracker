import type { Qepik } from '@/lib/money'

export interface MoneyProps {
  amount: Qepik
  /** Leave out the ₼ sign, for table cells. */
  bare?: boolean
  className?: string
}
