import { useEffect, useRef, useState } from 'react'
import {
  fetchExchangeRate,
  SUPPORTED_CURRENCIES,
} from '../services/exchangeService.js'

function formatCurrency(amount, currency) {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency,
    maximumFractionDigits: 2,
  }).format(amount)
}

function ExchangeRates() {
  const [amount, setAmount] = useState('1')
  const [from, setFrom] = useState('EUR')
  const [to, setTo] = useState('USD')
  const [result, setResult] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const requestController = useRef(null)

  useEffect(
    () => () => {
      requestController.current?.abort()
    },
    [],
  )

  async function handleSubmit(event) {
    event.preventDefault()
    const parsedAmount = Number(amount)

    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      setErrorMessage('Introduce una cantidad mayor que cero.')
      setResult(null)
      return
    }

    requestController.current?.abort()
    const controller = new AbortController()
    requestController.current = controller
    setIsLoading(true)
    setErrorMessage('')
    setResult(null)

    try {
      const exchange = await fetchExchangeRate(from, to, controller.signal)
      setResult({
        ...exchange,
        amount: parsedAmount,
        convertedAmount: parsedAmount * exchange.rate,
      })
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') {
        return
      }
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'No se pudo consultar el tipo de cambio. Inténtalo de nuevo más tarde.',
      )
    } finally {
      if (!controller.signal.aborted) {
        setIsLoading(false)
      }
    }
  }

  function clearPreviousResult() {
    requestController.current?.abort()
    setIsLoading(false)
    setResult(null)
    setErrorMessage('')
  }

  return (
    <main className="container py-4 py-lg-5">
      <header className="mb-4">
        <p className="small text-success fw-semibold text-uppercase mb-2">
          MoneyTracker
        </p>
        <h1 className="h2 fw-bold mb-2">Conversor de divisas</h1>
        <p className="text-secondary mb-0">
          Consulta tipos de cambio públicos y convierte una cantidad.
        </p>
      </header>

      <div className="row g-4">
        <div className="col-12 col-lg-7">
          <form className="card border-0 shadow-sm" onSubmit={handleSubmit}>
            <div className="card-body p-4 p-lg-5">
              <div className="mb-4">
                <label className="form-label fw-semibold" htmlFor="exchange-amount">
                  Cantidad
                </label>
                <input
                  className="form-control"
                  id="exchange-amount"
                  min="0.01"
                  onChange={(event) => {
                    setAmount(event.target.value)
                    clearPreviousResult()
                  }}
                  required
                  step="any"
                  type="number"
                  value={amount}
                />
              </div>

              <div className="row g-3 mb-4">
                <div className="col-12 col-md-6">
                  <label className="form-label fw-semibold" htmlFor="exchange-from">
                    De
                  </label>
                  <select
                    className="form-select"
                    id="exchange-from"
                    onChange={(event) => {
                      setFrom(event.target.value)
                      clearPreviousResult()
                    }}
                    value={from}
                  >
                    {SUPPORTED_CURRENCIES.map((currency) => (
                      <option key={currency.code} value={currency.code}>
                        {currency.code} — {currency.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="col-12 col-md-6">
                  <label className="form-label fw-semibold" htmlFor="exchange-to">
                    A
                  </label>
                  <select
                    className="form-select"
                    id="exchange-to"
                    onChange={(event) => {
                      setTo(event.target.value)
                      clearPreviousResult()
                    }}
                    value={to}
                  >
                    {SUPPORTED_CURRENCIES.map((currency) => (
                      <option key={currency.code} value={currency.code}>
                        {currency.code} — {currency.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {errorMessage && (
                <div className="alert alert-danger" role="alert">
                  {errorMessage}
                </div>
              )}

              <button
                className="btn btn-success w-100"
                disabled={isLoading}
                type="submit"
              >
                {isLoading ? 'Consultando…' : 'Consultar conversión'}
              </button>
            </div>
          </form>
        </div>

        <div className="col-12 col-lg-5">
          <section className="card h-100 border-0 shadow-sm" aria-live="polite">
            <div className="card-body p-4 p-lg-5">
              <h2 className="h5 fw-semibold mb-4">Resultado</h2>
              {result ? (
                <>
                  <p className="text-secondary mb-1">
                    {formatCurrency(result.amount, result.from)} =
                  </p>
                  <p className="h3 fw-bold text-success">
                    {formatCurrency(result.convertedAmount, result.to)}
                  </p>
                  <p className="small text-secondary">
                    1 {result.from} = {result.rate.toLocaleString('es-ES', {
                      maximumFractionDigits: 6,
                    })}{' '}
                    {result.to}
                  </p>
                  <p className="small text-secondary mb-0">
                    Actualizado: {result.updatedAt || 'fecha no indicada'}
                  </p>
                </>
              ) : (
                <p className="text-secondary mb-0" role="status">
                  Elige las monedas e inicia una consulta para ver el tipo de
                  cambio actual.
                </p>
              )}
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}

export default ExchangeRates
