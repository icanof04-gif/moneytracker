import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import TransactionForm from './TransactionForm.jsx'

afterEach(cleanup)

describe('TransactionForm', () => {
  it('submits a validated income in integer cents', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn().mockResolvedValue(undefined)
    render(<TransactionForm onSubmit={onSubmit} type="income" />)

    await user.type(screen.getByLabelText('Concepto'), ' Nómina ')
    await user.type(screen.getByLabelText('Importe (€)'), '10.50')
    await user.click(screen.getByRole('button', { name: 'Registrar ingreso' }))

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          title: 'Nómina',
          amountInCents: 1050,
          type: 'income',
          category: 'salary',
        }),
      )
    })
  })

  it('rejects a zero amount without calling the submit handler', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<TransactionForm onSubmit={onSubmit} type="expense" />)

    await user.type(screen.getByLabelText('Concepto'), 'Compra')
    await user.type(screen.getByLabelText('Importe (€)'), '0')
    await user.click(screen.getByRole('button', { name: 'Registrar gasto' }))

    const alert = await screen.findByRole('alert')
    expect(alert.textContent).toContain('El importe debe ser un número mayor que cero.')
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('rejects amounts with more than two decimal places', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<TransactionForm onSubmit={onSubmit} type="expense" />)

    await user.type(screen.getByLabelText('Concepto'), 'Compra')
    await user.type(screen.getByLabelText('Importe (€)'), '1.001')
    await user.click(screen.getByRole('button', { name: 'Registrar gasto' }))

    const alert = await screen.findByRole('alert')
    expect(alert.textContent).toContain('como máximo dos decimales')
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('ignores a second submit while the first request is pending', async () => {
    const user = userEvent.setup()
    let resolveSubmit
    const onSubmit = vi.fn(
      () =>
        new Promise((resolve) => {
          resolveSubmit = resolve
        }),
    )
    render(<TransactionForm onSubmit={onSubmit} type="income" />)

    await user.type(screen.getByLabelText('Concepto'), 'Nómina')
    await user.type(screen.getByLabelText('Importe (€)'), '10')
    const form = screen.getByRole('button', { name: 'Registrar ingreso' }).closest('form')
    fireEvent.submit(form)
    fireEvent.submit(form)

    expect(onSubmit).toHaveBeenCalledTimes(1)
    resolveSubmit()
    await waitFor(() => {
      expect(screen.getByRole('status').textContent).toContain(
        'El ingreso se ha registrado.',
      )
    })
  })
})
