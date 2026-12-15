import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore'
import { getFirebaseServices } from './firebase.js'

const transactionsCollection = 'transactions'

function requireUserId(userId) {
  if (!userId) {
    throw new Error('No hay una sesión autenticada para acceder a los movimientos.')
  }
}

function getTransactionFields(transaction) {
  return {
    title: transaction.title,
    amountInCents: transaction.amountInCents,
    type: transaction.type,
    category: transaction.category,
    date: transaction.date,
    description: transaction.description,
  }
}

export function subscribeToTransactions(userId, onTransactions, onError) {
  requireUserId(userId)
  const { db } = getFirebaseServices()
  const userTransactions = query(
    collection(db, transactionsCollection),
    where('userId', '==', userId),
  )

  return onSnapshot(
    userTransactions,
    (snapshot) => {
      const transactions = snapshot.docs.map((transactionDocument) => {
        const data = transactionDocument.data()
        return {
          ...data,
          id: transactionDocument.id,
          createdAt: data.createdAt?.toMillis?.() ?? 0,
        }
      })
      onTransactions(transactions)
    },
    onError,
  )
}

export async function createTransaction(userId, transaction) {
  requireUserId(userId)
  const { db } = getFirebaseServices()
  await addDoc(collection(db, transactionsCollection), {
    ...getTransactionFields(transaction),
    userId,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
}

export async function updateTransaction(userId, transactionId, changes) {
  requireUserId(userId)
  const { db } = getFirebaseServices()
  await updateDoc(doc(db, transactionsCollection, transactionId), {
    ...getTransactionFields(changes),
    updatedAt: serverTimestamp(),
  })
}

export async function deleteTransaction(userId, transactionId) {
  requireUserId(userId)
  const { db } = getFirebaseServices()
  await deleteDoc(doc(db, transactionsCollection, transactionId))
}
