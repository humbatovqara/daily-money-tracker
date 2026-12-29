/** Money is stored as whole qəpik (1 ₼ = 100) to avoid rounding errors. */
export type Qepik = number

/** Reads '5', '5.5' or '5,50'. Returns null unless it is a positive amount. */
export function parseAmount(text: string): Qepik | null {
  const match = /^(\d{1,7})(?:[.,](\d{1,2}))?$/.exec(text.trim())
  if (!match) return null
  const amount = Number(match[1]) * 100 + Number((match[2] ?? '').padEnd(2, '0'))
  return amount > 0 ? amount : null
}

export function formatAmount(amount: Qepik): string {
  const sign = amount < 0 ? '−' : ''
  return `${sign}${(Math.abs(amount) / 100).toFixed(2)}`
}

export function formatMoney(amount: Qepik): string {
  return `${formatAmount(amount)} ₼`
}
