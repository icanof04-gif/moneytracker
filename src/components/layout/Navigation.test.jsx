import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import Navigation from './Navigation.jsx'

afterEach(cleanup)

describe('Navigation', () => {
  it('marks the current route as active', () => {
    render(
      <MemoryRouter initialEntries={['/expense']}>
        <Navigation />
      </MemoryRouter>,
    )

    expect(screen.getByRole('link', { name: 'Gastos' }).getAttribute('aria-current')).toBe(
      'page',
    )
  })

  it('opens the responsive navigation menu', async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <Navigation />
      </MemoryRouter>,
    )

    const toggle = screen.getByRole('button', { name: 'Abrir navegación' })
    await user.click(toggle)

    expect(toggle.getAttribute('aria-expanded')).toBe('true')
    expect(screen.getByRole('button', { name: 'Cerrar navegación' })).toBe(toggle)
  })
})
