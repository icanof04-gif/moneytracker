import { formatCurrency } from '../../utils/currency.js'
import { formatDate } from '../../utils/date.js'
import CategoryBadge from '../transactions/CategoryBadge.jsx'

function RecentTransactions({ transactions }) {
  if (transactions.length === 0) {
    return (
      <div className="text-center rounded-3 bg-body-tertiary px-3 py-5">
        <h3 className="h6 fw-semibold">Aún no hay movimientos</h3>
        <p className="text-secondary mb-0">
          Cuando registres ingresos o gastos, aparecerán aquí.
        </p>
      </div>
    )
  }

  return (
    <ul className="list-group list-group-flush">
      {transactions.map((transaction) => (
        <li
          className="list-group-item d-flex justify-content-between align-items-center px-0"
          key={transaction.id}
        >
          <div>
            <p className="fw-semibold mb-1">{transaction.title}</p>
            <p className="small text-secondary mb-2">
              {formatDate(transaction.date)}
            </p>
            <CategoryBadge categoryId={transaction.category} />
          </div>
          <span
            className={
              transaction.type === 'income'
                ? 'fw-semibold text-success'
                : 'fw-semibold text-danger'
            }
          >
            {transaction.type === 'income' ? '+' : '-'}
              {formatCurrency(transaction.amountInCents)}
          </span>
        </li>
      ))}
    </ul>
  )
}

export default RecentTransactions
