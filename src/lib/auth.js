import { createContext, useContext } from 'react'

// { user, loading }: `user` is the signed-in Firebase user, or null.
export const AuthContext = createContext({ user: null, loading: true })
export const useAuth = () => useContext(AuthContext)

const MESSAGES = {
  'auth/invalid-credential': 'That email and password don’t match an account.',
  'auth/user-not-found': 'That email and password don’t match an account.',
  'auth/wrong-password': 'That email and password don’t match an account.',
  'auth/invalid-email': 'Enter a valid email address.',
  'auth/email-already-in-use': 'There’s already an account with that email. Sign in instead.',
  'auth/weak-password': 'Use a stronger password, with at least 6 characters.',
  'auth/password-does-not-meet-requirements': 'Use a stronger password.',
  'auth/too-many-requests': 'Too many tries. Please wait a few minutes.',
  'auth/network-request-failed': 'We can’t connect right now. Check your internet connection.',
  'auth/popup-blocked': 'Your browser blocked the Google window. Allow pop-ups and try again.',
  'auth/account-exists-with-different-credential': 'You already have an account with that email. Sign in the way you did before.',
  'auth/invalid-phone-number': 'Enter a valid phone number, with the country code if it isn’t a US number.',
  'auth/invalid-verification-code': 'That code isn’t right. Check the text message and try again.',
  'auth/code-expired': 'That code has expired. Request a new one.',
  'auth/operation-not-allowed': 'This way of signing in isn’t available yet. Please try another.',
}

export function authErrorMessage(error) {
  // Closing the Google window isn't an error worth showing.
  if (['auth/popup-closed-by-user', 'auth/cancelled-popup-request'].includes(error.code)) return null
  console.error(error)
  return MESSAGES[error.code] ?? 'We couldn’t sign you in. Please try again.'
}
