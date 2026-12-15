import { getApp, getApps, initializeApp } from 'firebase/app'
import { getAuth, signInAnonymously } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

const firebaseAppName = 'moneytracker'

function getMissingConfiguration() {
  return Object.entries(firebaseConfig)
    .filter(([, value]) => !value)
    .map(([key]) => key)
}

export function isFirebaseConfigured() {
  return getMissingConfiguration().length === 0
}

export function getFirebaseServices() {
  const missingConfiguration = getMissingConfiguration()
  if (missingConfiguration.length > 0) {
    throw new Error(
      `Faltan variables de Firebase: ${missingConfiguration.join(', ')}. Configura el archivo .env local.`,
    )
  }

  const app = getApps().some((existingApp) => existingApp.name === firebaseAppName)
    ? getApp(firebaseAppName)
    : initializeApp(firebaseConfig, firebaseAppName)

  return {
    auth: getAuth(app),
    db: getFirestore(app),
  }
}

export async function ensureAnonymousUser() {
  const { auth } = getFirebaseServices()

  if (auth.currentUser) {
    return auth.currentUser
  }

  const credentials = await signInAnonymously(auth)
  return credentials.user
}
