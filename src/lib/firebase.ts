import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app'
import { getFirestore, Firestore } from 'firebase/firestore'
import { getAuth, Auth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY ?? '',
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN ?? '',
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ?? '',
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET ?? '',
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID ?? '',
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID ?? '',
}

const isFirebaseConfigured = Boolean(process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID)

if (!isFirebaseConfigured) {
  console.warn(
    '[Firebase] Required environment variables are not set. ' +
    'Firebase features (Firestore, Auth) will throw on first use. ' +
    'Set NEXT_PUBLIC_FIREBASE_PROJECT_ID and related vars in .env.local to enable Firebase.'
  )
}

const app: FirebaseApp = !getApps().length ? initializeApp(firebaseConfig) : getApp()
const db: Firestore = getFirestore(app)
const auth: Auth = getAuth(app)

export { app, db, auth, isFirebaseConfigured }
