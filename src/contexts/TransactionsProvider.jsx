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

  return (
    <TransactionsContext.Provider value={{ transactions, addTransaction }}>
      {children}
    </TransactionsContext.Provider>
  )
}

export default TransactionsProvider
