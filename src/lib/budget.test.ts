import { describe, expect, it } from 'vitest'
import { buildDayRows, findOverlap, getDayBalances, type Entry, type Period } from './budget'
import {
  countDays,
  formatDay,
  formatRelativeDay,
  fromLocalDate,
  getCalendarRange,
  getMonthLaterEnd,
  toLocalDate,
} from './date'
import { formatMoney, parseAmount } from './money'

const november: Period = { id: 'p', startDate: '2026-11-01', endDate: '2026-11-30', amount: 60000 }

let nextId = 0
const entry = (date: string, kind: Entry['kind'], amount: number): Entry => ({
  id: String(nextId++), date, kind, amount,
})

describe('buildDayRows', () => {
  it('matches the agreed 600 ₼ example', () => {
    const rows = buildDayRows(
      november,
      [
        entry('2026-11-01', 'expense', 500),
        entry('2026-11-01', 'income', 50),
        entry('2026-11-02', 'expense', 300),
        entry('2026-11-03', 'expense', 1600),
        entry('2026-11-03', 'expense', 1000),
      ],
      '2026-11-03',
    )
    expect(rows.map((r) => [r.left, r.total])).toEqual([
      [1550, 1550],
      [1700, 3250],
      [-600, 2650],
    ])
  })

  it('adds the full limit for days without entries', () => {
    expect(buildDayRows(november, [], '2026-11-04').at(-1)?.total).toBe(8000)
  })

  it('stops at the end of the period and is empty before it starts', () => {
    expect(buildDayRows(november, [], '2027-01-01')).toHaveLength(30)
    expect(buildDayRows(november, [], '2026-10-31')).toHaveLength(0)
  })

  it('does not lose qəpik when the amount does not divide evenly', () => {
    const december = { ...november, startDate: '2026-12-01', endDate: '2026-12-31' }
    const rows = buildDayRows(december, [], '2026-12-31')
    expect(rows.at(-1)?.total).toBe(60000)
    expect(new Set(rows.map((r) => r.limit))).toEqual(new Set([1935, 1936]))
  })
})

describe('getDayBalances', () => {
  it('uses the limit of the period each day belongs to', () => {
    const december = { ...november, id: 'd', startDate: '2026-12-01', endDate: '2026-12-30', amount: 90000 }
    const balances = getDayBalances(
      [december, november],
      [
        entry('2026-11-29', 'expense', 2000), // exactly the limit
        entry('2026-11-30', 'expense', 2500), // over 20
        entry('2026-12-01', 'expense', 2500), // under 30
        entry('2026-12-02', 'expense', 3500), // over 30, but covered by income
        entry('2026-12-02', 'income', 600),
        entry('2026-12-03', 'expense', 3001),
      ],
      { from: '2026-11-29', to: '2026-12-31', today: '2026-12-04' },
    )
    expect(Object.fromEntries(balances)).toEqual({
      '2026-11-29': 0,
      '2026-11-30': -500,
      '2026-12-01': 500,
      '2026-12-02': 100,
      '2026-12-03': -1,
      '2026-12-04': 3000,
    })
  })

  it('covers every day a calendar page can show', () => {
    expect(getCalendarRange('2026-12-30')).toEqual({ from: '2026-11-25', to: '2027-01-13' })
  })
})

describe('periods', () => {
  it('ends the day before the same day next month', () => {
    expect(getMonthLaterEnd('2026-11-01')).toBe('2026-11-30')
    expect(getMonthLaterEnd('2026-12-05')).toBe('2027-01-04')
    expect(getMonthLaterEnd('2027-01-31')).toBe('2027-02-27')
    expect(countDays('2026-11-05', '2026-12-04')).toBe(30)
  })

  it('writes dates in Azerbaijani', () => {
    expect(formatDay('2026-11-01')).toBe('1 noyabr')
    expect(formatRelativeDay('2026-11-01', '2026-11-01')).toBe('Bu gün, 1 noyabr')
    expect(formatRelativeDay('2026-10-31', '2026-11-01')).toBe('Dünən, 31 oktyabr')
  })

  it('converts calendar dates without shifting the day', () => {
    expect(fromLocalDate(toLocalDate('2026-03-29'))).toBe('2026-03-29')
  })

  it('finds overlaps but ignores the period being edited', () => {
    const draft = { startDate: '2026-11-30', endDate: '2026-12-29', amount: 1 }
    expect(findOverlap([november], draft)).toBe(november)
    expect(findOverlap([november], { ...draft, startDate: '2026-12-01' })).toBeUndefined()
    expect(findOverlap([november], { ...draft, id: 'p' })).toBeUndefined()
  })
})

describe('money', () => {
  it('parses dots and commas and rejects anything else', () => {
    expect(['5', '5.5', '5,05', ' 0.50 '].map(parseAmount)).toEqual([500, 550, 505, 50])
    expect(['', '0', '-5', '5.555', 'abc', '5.'].map(parseAmount)).toEqual(Array(6).fill(null))
  })

  it('formats negatives', () => {
    expect(formatMoney(-600)).toBe('−6.00 ₼')
  })
})
