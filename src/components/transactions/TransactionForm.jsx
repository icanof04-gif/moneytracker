import { useRef, useState } from 'react'
import { TRANSACTION_CATEGORIES } from '../../utils/categories.js'
import { getCurrentLocalDate, isValidDateString } from '../../utils/date.js'

function createInitialValues(type, transaction) {
  return {
    title: transaction?.title ?? '',
    amount:
      transaction?.amountInCents === undefined
        ? ''
        : (transaction.amountInCents / 100).toFixed(2),
    category: transaction?.category ?? TRANSACTION_CATEGORIES[type][0].id,
    date: transaction?.date ?? getCurrentLocalDate(),
    description: transaction?.description ?? '',
  }
}

function TransactionForm({
  type,
  onSubmit,
  initialTransaction,
  onCancel,
  isDisabled = false,
}) {
  const isIncome = type === 'income'
  const categories = TRANSACTION_CATEGORIES[type]
  const isEditing = Boolean(initialTransaction)
  const [values, setValues] = useState(() =>
    createInitialValues(type, initialTransaction),
  )
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const submittingRef = useRef(false)

  function handleChange(event) {
    const { name, value } = event.target
    setValues((currentValues) => ({ ...currentValues, [name]: value }))
    setErrorMessage('')
    setSuccessMessage('')
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (submittingRef.current) {
      return
    }

    const title = values.title.trim()
    const parsedAmount = Number(values.amount)
    const amountInCents = Math.round(parsedAmount * 100)

    if (!title) {
      setErrorMessage('Introduce un concepto.')
      return
    }
    if (!Number.isFinite(parsedAmount) || !Number.isSafeInteger(amountInCents) || amountInCents <= 0) {
      setErrorMessage('El importe debe ser un número mayor que cero.')
      return
    }
    if (!/^\d+(?:\.\d{1,2})?$/.test(values.amount)) {
      setErrorMessage('El importe puede tener como máximo dos decimales.')
      return
    }
    if (!categories.some((category) => category.id === values.category)) {
      setErrorMessage('Selecciona una categoría válida.')
      return
    }
    if (!isValidDateString(values.date)) {
      setErrorMessage('Selecciona una fecha válida.')
      return
    }

    submittingRef.current = true
    setIsSubmitting(true)
    setErrorMessage('')
    setSuccessMessage('')

    try {
      await onSubmit({
        title,
        amountInCents,
        type,
        category: values.category,
        date: values.date,
        description: values.description.trim(),
      })
      setValues(createInitialValues(type))
      setSuccessMessage(
        isEditing
          ? 'El movimiento se ha actualizado.'
          : isIncome
            ? 'El ingreso se ha registrado.'
            : 'El gasto se ha registrado.',
      )
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'No se pudo registrar el movimiento. Inténtalo de nuevo.',
      )
    } finally {
      submittingRef.current = false
      setIsSubmitting(false)
    }
  }

  return (
    <form className="card border-0 shadow-sm" onSubmit={handleSubmit} noValidate>
      <div className="card-body p-4 p-lg-5">
        <div className="mb-4">
          <label className="form-label fw-semibold" htmlFor="transaction-title">
            Concepto
          </label>
          <input
            autoComplete="off"
            className="form-control"
            id="transaction-title"
            maxLength={100}
            name="title"
            onChange={handleChange}
            required
            value={values.title}
          />
        </div>

        <div className="row g-3 mb-4">
          <div className="col-12 col-md-6">
            <label className="form-label fw-semibold" htmlFor="transaction-amount">
              Importe (€)
            </label>
            <input
              className="form-control"
              id="transaction-amount"
              inputMode="decimal"
              min="0.01"
              name="amount"
              onChange={handleChange}
              required
              step="0.01"
              type="number"
              value={values.amount}
            />
          </div>
          <div className="col-12 col-md-6">
            <label className="form-label fw-semibold" htmlFor="transaction-category">
              Categoría
            </label>
            <select
              className="form-select"
              id="transaction-category"
              name="category"
              onChange={handleChange}
              required
              value={values.category}
            >
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mb-4">
          <label className="form-label fw-semibold" htmlFor="transaction-date">
            Fecha
          </label>
          <input
            className="form-control"
            id="transaction-date"
            name="date"
            onChange={handleChange}
            required
            type="date"
            value={values.date}
          />
        </div>

        <div className="mb-4">
          <label className="form-label fw-semibold" htmlFor="transaction-description">
            Descripción (opcional)
          </label>
          <textarea
            className="form-control"
            id="transaction-description"
            maxLength={500}
            name="description"
            onChange={handleChange}
            rows={3}
            value={values.description}
          />
        </div>

        {errorMessage && (
          <div className="alert alert-danger" role="alert">
            {errorMessage}
          </div>
        )}
        {successMessage && (
          <div className="alert alert-success" role="status">
            {successMessage}
          </div>
        )}

        <button
          className={`btn ${isIncome ? 'btn-success' : 'btn-danger'} w-100`}
          disabled={isSubmitting || isDisabled}
          type="submit"
        >
          {isSubmitting
            ? 'Guardando…'
            : isEditing
              ? 'Guardar cambios'
              : `Registrar ${isIncome ? 'ingreso' : 'gasto'}`}
        </button>
        {onCancel && (
          <button
            className="btn btn-link text-secondary w-100 mt-2"
            disabled={isSubmitting}
            onClick={onCancel}
            type="button"
          >
            Cancelar edición
          </button>
        )}
      </div>
    </form>
  )
}

export default TransactionForm
