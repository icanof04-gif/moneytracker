import { useState } from 'react'
import { TransactionsContext } from './TransactionsContext.js'

function TransactionsProvider({ children }) {
  const [transactions, setTransactions] = useState([])

  async function addTransaction(transaction) {
    setTransactions((currentTransactions) => [
      {
        ...transaction,
        id: crypto.randomUUID(),
        createdAt: Date.now(),
      },
      ...currentTransactions,
    ])
  }

  async function updateTransaction(transactionId, changes) {
    setTransactions((currentTransactions) =>
      currentTransactions.map((transaction) =>
        transaction.id === transactionId
          ? { ...transaction, ...changes, updatedAt: Date.now() }
          : transaction,
      ),
    )
  }

  async function deleteTransaction(transactionId) {
    setTransactions((currentTransactions) =>
      currentTransactions.filter((transaction) => transaction.id !== transactionId),
    )
  }

  return (
    <TransactionsContext.Provider
      value={{ transactions, addTransaction, updateTransaction, deleteTransaction }}
    >
      {children}
    </TransactionsContext.Provider>
  )
}

export default TransactionsProvider
