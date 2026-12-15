import { describe, expect, it } from 'vitest'
import { calculateFinancialSummary } from './financialCalculations.js'

describe('calculateFinancialSummary', () => {
  it('returns zero totals for an empty transaction list', () => {
    expect(calculateFinancialSummary([])).toEqual({
      income: 0,
      expenses: 0,
      balance: 0,
      transactionCount: 0,
    })
  })

  it('calculates income, expenses, and balance in integer cents', () => {
    const result = calculateFinancialSummary([
      { type: 'income', amountInCents: 1050 },
      { type: 'expense', amountInCents: 400 },
    ])

    expect(result).toEqual({
      income: 1050,
      expenses: 400,
      balance: 650,
      transactionCount: 2,
    })
  })
})
