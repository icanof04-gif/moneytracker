import { getFirestore } from 'firebase/firestore'
import { getFirebaseApp } from './firebaseApp.js'

export function getDatabase() {
  return getFirestore(getFirebaseApp())
}
