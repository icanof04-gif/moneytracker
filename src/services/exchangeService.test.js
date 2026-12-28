import { afterEach, describe, expect, it, vi } from 'vitest'
import { fetchExchangeRate } from './exchangeService.js'

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('fetchExchangeRate', () => {
  it('returns a validated rate from the provider response', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          result: 'success',
          base_code: 'EUR',
          rates: { USD: 1.08 },
          time_last_update_utc: 'Tue, 15 Dec 2026 00:00:00 +0000',
          time_next_update_utc: 'Wed, 16 Dec 2026 00:00:00 +0000',
        }),
      }),
    )

    await expect(fetchExchangeRate('EUR', 'USD')).resolves.toMatchObject({
      from: 'EUR',
      to: 'USD',
      rate: 1.08,
    })
  })

  it('rejects unsupported currency codes before making a request', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)

    await expect(fetchExchangeRate('EUR', 'XXX')).rejects.toThrow(
      'Selecciona monedas disponibles',
    )
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('surfaces provider HTTP errors', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: false, status: 503 }),
    )

    await expect(fetchExchangeRate('EUR', 'USD')).rejects.toThrow('HTTP 503')
  })
})
