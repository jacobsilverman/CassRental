import { RecaptchaVerifier } from 'firebase/auth'
import { createContext, useContext, useEffect, useRef } from 'react'
import { auth } from './firebase.js'

// { user, loading }: `user` is the signed-in Firebase user, or null.
export const AuthContext = createContext({ user: null, loading: true })
export const useAuth = () => useContext(AuthContext)

// US numbers can be typed without a country code.
export function toInternational(phone) {
  const digits = phone.replace(/\D/g, '')
  if (phone.trim().startsWith('+')) return `+${digits}`
  return digits.length === 11 && digits.startsWith('1') ? `+${digits}` : `+1${digits}`
}

/** The check Firebase needs before it sends a text. Put `box` on an empty div, and call `verifier()` for each text. */
export function useRecaptcha() {
  const box = useRef(null)
  const current = useRef(null)
  useEffect(() => () => current.current?.clear(), [])

  function verifier() {
    // reCAPTCHA can be used once per element, so each try gets a new one.
    current.current?.clear()
    current.current = new RecaptchaVerifier(auth, box.current.appendChild(document.createElement('div')), { size: 'invisible' })
    return current.current
  }
  return { box, verifier }
}

const MESSAGES = {
  'auth/invalid-credential': 'That email and password don’t match an account.',
  'auth/user-not-found': 'That email and password don’t match an account.',
  'auth/wrong-password': 'That email and password don’t match an account.',
  'auth/invalid-email': 'Enter a valid email address.',
  'auth/email-already-in-use': 'There’s already an account with that email. Sign in instead.',
  'auth/weak-password': 'Use a stronger password.',
  'auth/password-does-not-meet-requirements': 'Use a stronger password.',
  'auth/too-many-requests': 'Too many tries. Please wait a few minutes.',
  'auth/network-request-failed': 'We can’t connect right now. Check your internet connection.',
  'auth/popup-blocked': 'Your browser blocked the Google window. Allow pop-ups and try again.',
  'auth/account-exists-with-different-credential': 'You already have an account with that email. Sign in the way you did before.',
  'auth/invalid-phone-number': 'Enter a valid phone number, with the country code if it isn’t a US number.',
  'auth/invalid-verification-code': 'That code isn’t right. Check the text message and try again.',
  'auth/code-expired': 'That code has expired. Request a new one.',
  'auth/requires-recent-login': 'For your security, sign out and back in, then make this change.',
  'auth/credential-already-in-use': 'That phone number belongs to another account.',
  'auth/operation-not-allowed': 'This way of signing in isn’t available yet. Please try another.',
}

/** `messages` replaces some of the wording above. Its `other` is for errors that aren't listed. */
export function authErrorMessage(error, messages = {}) {
  // Closing the Google window isn't an error worth showing.
  if (['auth/popup-closed-by-user', 'auth/cancelled-popup-request'].includes(error.code)) return null
  console.error(error)
  return messages[error.code] ?? MESSAGES[error.code] ?? messages.other ?? 'We couldn’t sign you in. Please try again.'
}
