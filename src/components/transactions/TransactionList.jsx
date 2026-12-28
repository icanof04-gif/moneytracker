import { formatCurrency } from '../../utils/currency.js'
import { formatDate } from '../../utils/date.js'
import CategoryBadge from './CategoryBadge.jsx'

function TransactionList({
  transactions,
  hasAnyTransactions,
  onEdit,
  onDelete,
  isDisabled = false,
}) {
  if (transactions.length === 0) {
    return (
      <div className="card border-0 shadow-sm">
        <div className="card-body py-5 text-center" role="status">
          <h2 className="h5">
            {hasAnyTransactions ? 'No hay resultados' : 'Aún no hay movimientos'}
          </h2>
          <p className="text-secondary mb-0">
            {hasAnyTransactions
              ? 'Prueba a cambiar los filtros de búsqueda.'
              : 'Los movimientos que registres aparecerán en este historial.'}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="card border-0 shadow-sm">
      <div className="table-responsive">
        <table className="table align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th scope="col">Concepto</th>
              <th scope="col">Tipo</th>
              <th scope="col">Categoría</th>
              <th scope="col">Fecha</th>
              <th className="text-end" scope="col">
                Importe
              </th>
              <th scope="col">
                <span className="visually-hidden">Acciones</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => {
              const isIncome = transaction.type === 'income'

              return (
                <tr key={transaction.id}>
                  <td>
                    <span className="fw-semibold">{transaction.title}</span>
                    {transaction.description && (
                      <span className="d-block small text-secondary">
                        {transaction.description}
                      </span>
                    )}
                  </td>
                  <td>
                    <span className={isIncome ? 'badge text-bg-success' : 'badge text-bg-danger'}>
                      {isIncome ? 'Ingreso' : 'Gasto'}
                    </span>
                  </td>
                  <td>
                    <CategoryBadge categoryId={transaction.category} />
                  </td>
                  <td>{formatDate(transaction.date)}</td>
                  <td className={`text-end fw-semibold ${isIncome ? 'text-success' : 'text-danger'}`}>
                    {isIncome ? '+' : '-'}
                    {formatCurrency(transaction.amountInCents)}
                  </td>
                  <td>
                    <div className="d-flex gap-2 justify-content-end">
                      <button
                        aria-label={`Editar ${transaction.title}`}
                        className="btn btn-sm btn-outline-secondary"
                        disabled={isDisabled}
                        onClick={() => onEdit(transaction)}
                        type="button"
                      >
                        Editar
                      </button>
                      <button
                        aria-label={`Eliminar ${transaction.title}`}
                        className="btn btn-sm btn-outline-danger"
                        disabled={isDisabled}
                        onClick={() => onDelete(transaction)}
                        type="button"
                      >
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default TransactionList
