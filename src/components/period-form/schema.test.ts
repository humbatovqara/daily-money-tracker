import { expect, it } from 'vitest'
import type { Period } from '@/lib/budget'
import { validatePeriod } from './schema'

const november: Period = { id: 'p', startDate: '2026-11-01', endDate: '2026-11-30', amount: 60000 }
const december = { amountText: '600', startDate: '2026-12-01', endDate: '2026-12-31' }

it('accepts a valid period', () => {
  expect(validatePeriod(december, [november])).toEqual({
    draft: { id: undefined, startDate: '2026-12-01', endDate: '2026-12-31', amount: 60000 },
  })
})

it('rejects bad amounts, reversed or missing dates, and overlaps', () => {
  const invalid = [
    { ...december, amountText: '0' },
    { ...december, endDate: '2026-11-30' },
    { ...december, endDate: '' },
    { ...december, startDate: '2026-11-30' },
  ]
  for (const values of invalid) {
    expect(validatePeriod(values, [november])).toHaveProperty('error')
  }
})
