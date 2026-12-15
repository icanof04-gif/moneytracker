import { useEffect, useState } from 'react'
import {
  ensureAnonymousUser,
  getFirebaseConfigurationError,
  isFirebaseConfigured,
} from '../services/firebase.js'
import {
  createTransaction as saveTransaction,
  deleteTransaction as removeTransaction,
  subscribeToTransactions,
  updateTransaction as saveTransactionChanges,
} from '../services/transactionService.js'
import { TransactionsContext } from './TransactionsContext.js'

function getErrorMessage(error) {
  return error instanceof Error
    ? error.message
    : 'No se pudo conectar con Firebase. Inténtalo de nuevo.'
}

function TransactionsProvider({ children }) {
  const [transactions, setTransactions] = useState([])
  const [userId, setUserId] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isActive = true
    let unsubscribe = () => {}

    async function connectToFirestore() {
      const configurationError = getFirebaseConfigurationError()
      if (!isFirebaseConfigured()) {
        setError(configurationError)
        setIsLoading(false)
        return
      }

      try {
        const user = await ensureAnonymousUser()
        if (!isActive) {
          return
        }

        setUserId(user.uid)
        unsubscribe = subscribeToTransactions(
          user.uid,
          (nextTransactions) => {
            if (isActive) {
              setTransactions(nextTransactions)
              setError('')
              setIsLoading(false)
            }
          },
          (subscriptionError) => {
            if (isActive) {
              setError(getErrorMessage(subscriptionError))
              setIsLoading(false)
            }
          },
        )
      } catch (connectionError) {
        if (isActive) {
          setError(getErrorMessage(connectionError))
          setIsLoading(false)
        }
      }
    }

    void connectToFirestore()

    return () => {
      isActive = false
      unsubscribe()
    }
  }, [])

  function requireAuthenticatedUser() {
    if (!userId) {
      throw new Error(
        error || 'Espera a que la sesión de Firebase esté disponible para guardar cambios.',
      )
    }
    return userId
  }

  async function addTransaction(transaction) {
    await saveTransaction(requireAuthenticatedUser(), transaction)
  }

  async function updateTransaction(transactionId, changes) {
    await saveTransactionChanges(
      requireAuthenticatedUser(),
      transactionId,
      changes,
    )
  }

  async function deleteTransaction(transactionId) {
    await removeTransaction(requireAuthenticatedUser(), transactionId)
  }

  return (
    <TransactionsContext.Provider
      value={{
        transactions,
        userId,
        isLoading,
        error,
        addTransaction,
        updateTransaction,
        deleteTransaction,
      }}
    >
      {children}
    </TransactionsContext.Provider>
  )
}

export default TransactionsProvider
