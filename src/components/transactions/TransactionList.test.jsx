import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import TransactionList from './TransactionList.jsx'

afterEach(cleanup)

describe('TransactionList', () => {
  it('explains when there are no movements', () => {
    render(
      <TransactionList
        hasAnyTransactions={false}
        onDelete={vi.fn()}
        onEdit={vi.fn()}
        transactions={[]}
      />,
    )

    expect(screen.getByRole('status').textContent).toContain(
      'Aún no hay movimientos',
    )
  })

  it('explains when filters return no results', () => {
    render(
      <TransactionList
        hasAnyTransactions
        onDelete={vi.fn()}
        onEdit={vi.fn()}
        transactions={[]}
      />,
    )

    expect(screen.getByRole('status').textContent).toContain('No hay resultados')
  })
})
