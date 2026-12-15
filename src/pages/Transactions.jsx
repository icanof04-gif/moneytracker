import { useState } from 'react'
import TransactionFilters from '../components/transactions/TransactionFilters.jsx'
import TransactionList from '../components/transactions/TransactionList.jsx'
import useTransactions from '../hooks/useTransactions.js'

function Transactions() {
  const { transactions } = useTransactions()
  const [search, setSearch] = useState('')
  const [type, setType] = useState('all')
  const [category, setCategory] = useState('all')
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
      <TransactionList
        hasAnyTransactions={transactions.length > 0}
        transactions={filteredTransactions}
      />
    </main>
  )
}

export default Transactions
