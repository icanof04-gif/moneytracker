export const SUPPORTED_CURRENCIES = [
  { code: 'EUR', name: 'Euro' },
  { code: 'USD', name: 'Dólar estadounidense' },
  { code: 'GBP', name: 'Libra esterlina' },
  { code: 'JPY', name: 'Yen japonés' },
  { code: 'CAD', name: 'Dólar canadiense' },
  { code: 'CHF', name: 'Franco suizo' },
]

const exchangeRatesUrl = 'https://open.er-api.com/v6/latest'
const supportedCurrencyCodes = new Set(
  SUPPORTED_CURRENCIES.map((currency) => currency.code),
)

export async function fetchExchangeRate(from, to, signal) {
  if (!supportedCurrencyCodes.has(from) || !supportedCurrencyCodes.has(to)) {
    throw new Error('Selecciona monedas disponibles para consultar el cambio.')
  }

  const response = await fetch(`${exchangeRatesUrl}/${from}`, { signal })
  if (!response.ok) {
    throw new Error(`El servicio de divisas respondió con HTTP ${response.status}.`)
  }

  const data = await response.json()
  if (
    data.result !== 'success' ||
    data.base_code !== from ||
    !data.rates ||
    !Number.isFinite(data.rates[to])
  ) {
    throw new Error('El servicio de divisas devolvió una respuesta no válida.')
  }

  return {
    from,
    to,
    rate: data.rates[to],
    updatedAt: data.time_last_update_utc,
    nextUpdateAt: data.time_next_update_utc,
  }
}
