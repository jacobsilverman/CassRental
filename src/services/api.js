// The server in the CassRentalBackend project. Set VITE_API_URL to its public address before building the live site.
import { auth } from '../lib/firebase.js'

const API_URL = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:5000' : '')

export async function request(path, { signedIn = false, ...options } = {}) {
  let response
  if (signedIn && !auth?.currentUser) throw new Error('Please sign in first.')
  if (auth?.currentUser) {
    options.headers = { ...options.headers, Authorization: `Bearer ${await auth.currentUser.getIdToken()}` }
  }
  try {
    if (!API_URL) throw new Error('VITE_API_URL is not set')
    response = await fetch(API_URL + path, options)
  } catch (error) {
    console.error(error)
    throw new Error('We can’t reach the booking system right now.', { cause: error })
  }
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.error || 'Something went wrong. Please try again.')
  return data
}
