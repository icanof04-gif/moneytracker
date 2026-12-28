import { describe, expect, it } from 'vitest'
import {
  calculateExpenseCategoryBreakdown,
  calculateMonthlyBreakdown,
  filterTransactionsByMonths,
  getLastMonths,
} from './statistics.js'

describe('financial statistics', () => {
  const referenceDate = new Date(2025, 2, 15)
  const months = getLastMonths(3, referenceDate)

  it('filters to the selected calendar months and excludes future months', () => {
    const transactions = [
      { date: '2024-12-31' },
      { date: '2025-01-03' },
      { date: '2025-03-15' },
      { date: '2025-04-01' },
    ]

    expect(filterTransactionsByMonths(transactions, months, referenceDate)).toEqual(
      transactions.slice(1, 3),
    )
  })

  it('aggregates income, expenses, and balances by month', () => {
    const data = calculateMonthlyBreakdown(
      [
        { date: '2025-01-03', type: 'income', amountInCents: 10000 },
        { date: '2025-02-10', type: 'expense', amountInCents: 2500 },
      ],
      months,
    )

    expect(data.map(({ income, expenses, balance }) => [income, expenses, balance])).toEqual([
      [10000, 0, 10000],
      [0, 2500, -2500],
      [0, 0, 0],
    ])
  })

  it('groups expense totals by category and sorts largest first', () => {
    const data = calculateExpenseCategoryBreakdown([
      { type: 'expense', category: 'food', amountInCents: 2500 },
      { type: 'expense', category: 'transport', amountInCents: 1000 },
      { type: 'expense', category: 'food', amountInCents: 500 },
      { type: 'income', category: 'salary', amountInCents: 9000 },
    ])

    expect(data.map(({ categoryId, amountInCents }) => [categoryId, amountInCents])).toEqual([
      ['food', 3000],
      ['transport', 1000],
    ])
  })
})
