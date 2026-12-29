import { Link } from 'react-router-dom'
import { useAuth } from '../lib/auth.js'

export default function AccountLink() {
  const { user } = useAuth()
  const label = user ? 'Your account' : 'Sign in'
  return (
    <Link className="account-link" to={user ? '/account' : '/sign-in'} aria-label={label} title={label}>
      <svg viewBox="0 0 24 24" width="22" height="22" fill={user ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0z" />
      </svg>
    </Link>
  )
}
