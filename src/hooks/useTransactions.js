import { useContext } from 'react'
import { TransactionsContext } from '../contexts/TransactionsContext.js'

function useTransactions() {
  const context = useContext(TransactionsContext)

  if (!context) {
    throw new Error('useTransactions debe utilizarse dentro de TransactionsProvider')
  }

  return context
}

export default useTransactions
