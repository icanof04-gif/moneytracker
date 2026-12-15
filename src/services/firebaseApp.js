import { getApp, getApps, initializeApp } from 'firebase/app'
import {
  firebaseConfig,
  getFirebaseConfigurationError,
} from '../config/firebaseConfig.js'

const firebaseAppName = 'moneytracker'

export function getFirebaseApp() {
  const configurationError = getFirebaseConfigurationError()
  if (configurationError) {
    throw new Error(configurationError)
  }

  return getApps().some((existingApp) => existingApp.name === firebaseAppName)
    ? getApp(firebaseAppName)
    : initializeApp(firebaseConfig, firebaseAppName)
}
