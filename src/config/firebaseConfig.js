export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

function getMissingConfiguration() {
  return Object.entries(firebaseConfig)
    .filter(([, value]) => !value)
    .map(([key]) => key)
}

export function getFirebaseConfigurationError() {
  const missingConfiguration = getMissingConfiguration()
  if (missingConfiguration.length === 0) {
    return ''
  }

  return `Faltan variables de Firebase: ${missingConfiguration.join(', ')}. Configura el archivo .env local.`
}

export function isFirebaseConfigured() {
  return getFirebaseConfigurationError() === ''
}
