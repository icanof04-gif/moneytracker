import { getAuth, signInAnonymously } from 'firebase/auth'
import { getFirebaseApp } from './firebaseApp.js'

let anonymousSignInPromise

export async function ensureAnonymousUser() {
  const auth = getAuth(getFirebaseApp())
  await auth.authStateReady()

  if (auth.currentUser) {
    return auth.currentUser
  }

  if (!anonymousSignInPromise) {
    anonymousSignInPromise = signInAnonymously(auth)
      .then((credentials) => credentials.user)
      .finally(() => {
        anonymousSignInPromise = undefined
      })
  }

  return anonymousSignInPromise
}
