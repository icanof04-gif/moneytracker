import { useState } from 'react'
import TransactionForm from '../components/transactions/TransactionForm.jsx'
import TransactionFilters from '../components/transactions/TransactionFilters.jsx'
import TransactionList from '../components/transactions/TransactionList.jsx'
import useTransactions from '../hooks/useTransactions.js'

function Transactions() {
  const {
    transactions,
    userId,
    isLoading,
    updateTransaction,
    deleteTransaction,
  } = useTransactions()
  const [search, setSearch] = useState('')
  const [type, setType] = useState('all')
  const [category, setCategory] = useState('all')
  const [editingTransaction, setEditingTransaction] = useState(null)
  const [actionError, setActionError] = useState('')
  const normalizedSearch = search.trim().toLocaleLowerCase('es')

  const filteredTransactions = transactions
    .filter((transaction) => type === 'all' || transaction.type === type)
    .filter((transaction) => category === 'all' || transaction.category === category)
    .filter((transaction) =>
      transaction.title.toLocaleLowerCase('es').includes(normalizedSearch),
    )
    .sort(
      (first, second) =>
        second.date.localeCompare(first.date) || second.createdAt - first.createdAt,
    )

  async function handleEdit(updatedValues) {
    await updateTransaction(editingTransaction.id, updatedValues)
    setEditingTransaction(null)
  }

  async function handleDelete(transaction) {
    const confirmed = window.confirm(
      `¿Quieres eliminar el movimiento "${transaction.title}"?`,
    )
    if (!confirmed) {
      return
    }

    setActionError('')
    try {
      await deleteTransaction(transaction.id)
    } catch (error) {
      setActionError(
        error instanceof Error
          ? error.message
          : 'No se pudo eliminar el movimiento. Inténtalo de nuevo.',
      )
    }
  }

  return (
    <main className="container py-4 py-lg-5">
      <header className="mb-4">
        <p className="small text-success fw-semibold text-uppercase mb-2">
          MoneyTracker
        </p>
        <h1 className="h2 fw-bold mb-2">Movimientos</h1>
        <p className="text-secondary mb-0">
          Consulta y filtra tus ingresos y gastos.
        </p>
      </header>

      <TransactionFilters
        category={category}
        onCategoryChange={setCategory}
        onSearchChange={setSearch}
        onTypeChange={setType}
        search={search}
        type={type}
      />
      {editingTransaction && (
        <section className="mb-4" aria-labelledby="edit-transaction-title">
          <h2 className="h5 fw-semibold mb-3" id="edit-transaction-title">
            Editar movimiento
          </h2>
          <TransactionForm
            initialTransaction={editingTransaction}
            isDisabled={isLoading || !userId}
            key={editingTransaction.id}
            onCancel={() => setEditingTransaction(null)}
            onSubmit={handleEdit}
            type={editingTransaction.type}
          />
        </section>
      )}
      {actionError && (
        <div className="alert alert-danger" role="alert">
          {actionError}
        </div>
      )}
      <TransactionList
        hasAnyTransactions={transactions.length > 0}
        isDisabled={isLoading || !userId}
        onDelete={handleDelete}
        onEdit={setEditingTransaction}
        transactions={filteredTransactions}
      />
    </main>
  )
}

export default Transactions
