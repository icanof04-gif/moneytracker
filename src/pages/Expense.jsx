import TransactionForm from '../components/transactions/TransactionForm.jsx'
import useTransactions from '../hooks/useTransactions.js'

function Expense() {
  const { addTransaction, isLoading, userId } = useTransactions()

  return (
    <main className="container py-4 py-lg-5">
      <header className="mb-4">
        <p className="small text-danger fw-semibold text-uppercase mb-2">
          MoneyTracker
        </p>
        <h1 className="h2 fw-bold mb-2">Registrar gasto</h1>
        <p className="text-secondary mb-0">
          Añade un gasto con su concepto, importe, categoría y fecha.
        </p>
      </header>
      <div className="row">
        <div className="col-12 col-lg-8 col-xl-7">
          <TransactionForm
            isDisabled={isLoading || !userId}
            onSubmit={addTransaction}
            type="expense"
          />
        </div>
      </div>
    </main>
  )
}

export default Expense
