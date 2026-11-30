import { initializeApp, getApps, type FirebaseApp } from 'firebase/app'
import { getFirestore, type Firestore } from 'firebase/firestore'
import { initializeAppCheck, ReCaptchaV3Provider } from 'firebase/app-check'

const env = import.meta.env

const config = {
  apiKey: env.VITE_FIREBASE_API_KEY as string | undefined,
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN as string | undefined,
  projectId: env.VITE_FIREBASE_PROJECT_ID as string | undefined,
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET as string | undefined,
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID as string | undefined,
  appId: env.VITE_FIREBASE_APP_ID as string | undefined,
}

const isPlaceholder = (v?: string) => !v || v.startsWith('YOUR_')

export const isFirebaseConfigured =
  !isPlaceholder(config.apiKey) && !isPlaceholder(config.projectId) && !isPlaceholder(config.appId)

let app: FirebaseApp | null = null
let db: Firestore | null = null

/** Lazily initialises Firebase (only when the form is actually submitted). */
export function getDb(): Firestore {
  if (!isFirebaseConfigured) throw new Error('FIREBASE_NOT_CONFIGURED')
  if (!app) {
    app = getApps()[0] ?? initializeApp(config)
    const siteKey = env.VITE_FIREBASE_APPCHECK_SITE_KEY as string | undefined
    if (siteKey) {
      initializeAppCheck(app, { provider: new ReCaptchaV3Provider(siteKey), isTokenAutoRefreshEnabled: true })
    }
  }
  if (!db) db = getFirestore(app)
  return db
}
