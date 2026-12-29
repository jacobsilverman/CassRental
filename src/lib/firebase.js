import { initializeApp } from 'firebase/app'
import { connectAuthEmulator, getAuth } from 'firebase/auth'

const { VITE_FIREBASE_API_KEY: apiKey, VITE_FIREBASE_APP_ID: appId, VITE_AUTH_EMULATOR_URL: emulator } = import.meta.env

// Null until the Firebase values are set (see .env.example), so the rest of the site still works.
export const auth = apiKey
  ? getAuth(
      initializeApp({
        apiKey,
        appId,
        projectId: 'cassrental-c5e33',
        authDomain: 'cassrental-c5e33.firebaseapp.com',
      }),
    )
  : null

if (auth && emulator) connectAuthEmulator(auth, emulator, { disableWarnings: true })
