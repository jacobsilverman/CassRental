import { onAuthStateChanged } from 'firebase/auth'
import { useEffect, useState } from 'react'
import { AuthContext } from '../lib/auth.js'
import { auth } from '../lib/firebase.js'

export default function AuthProvider({ children }) {
  const [state, setState] = useState({ user: null, loading: Boolean(auth) })

  useEffect(() => {
    if (!auth) return undefined
    return onAuthStateChanged(auth, (user) => setState({ user, loading: false }))
  }, [])

  return <AuthContext value={state}>{children}</AuthContext>
}
