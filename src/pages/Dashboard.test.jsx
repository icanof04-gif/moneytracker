import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import Dashboard from './Dashboard.jsx'

vi.mock('../hooks/useTransactions.js', () => ({
  default: () => ({
    transactions: [
      {
        id: 'income-1',
        title: 'Nomina',
        amountInCents: 250000,
        type: 'income',
        category: 'salary',
        date: new Date().toISOString().slice(0, 10),
        createdAt: 1,
      },
      {
        id: 'expense-1',
        title: 'Compra',
        amountInCents: 5000,
        type: 'expense',
        category: 'food',
        date: new Date().toISOString().slice(0, 10),
        createdAt: 2,
      },
    ],
  }),
}))

describe('Dashboard', () => {
  it('muestra totales calculados y movimientos recientes', () => {
    render(<Dashboard />)

    expect(screen.getByRole('heading', { name: 'Resumen financiero' })).toBeTruthy()
    expect(screen.getAllByText(/2500,00/).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/50,00/).length).toBeGreaterThan(0)
    expect(screen.getByText('Compra')).toBeTruthy()
  })
})
