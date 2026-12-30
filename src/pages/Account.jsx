import { signOut } from 'firebase/auth'
import { useEffect, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { getProperty } from '../data/properties.js'
import { site } from '../data/site.js'
import { useAuth } from '../lib/auth.js'
import { formatDate } from '../lib/dates.js'
import { auth } from '../lib/firebase.js'
import { cancelReservation, fetchMyReservations } from '../services/ReservationService.js'
import './sign-in.css'

const STATUS = {
  unverified: 'Open the link we emailed you to confirm',
  pending: 'Waiting for approval',
  booked: 'Booked',
  declined: 'Declined',
  cancelled: 'Cancelled',
}
const CAN_CANCEL = ['unverified', 'pending', 'booked']

export default function Account() {
  const { user, loading } = useAuth()
  const [stays, setStays] = useState(null)
  const [error, setError] = useState(null)
  const uid = user?.uid

  const load = () => fetchMyReservations().then(setStays, (failure) => setError(failure.message))

  useEffect(() => {
    if (uid) load()
  }, [uid])

  async function handleCancel(stay) {
    if (!window.confirm(`Cancel ${formatDate(stay.start)} to ${formatDate(stay.end)}?`)) return
    setError(null)
    try {
      await cancelReservation(stay.id)
    } catch (failure) {
      setError(failure.message)
    }
    load()
  }

  if (loading) return <p role="status">Loading…</p>
  if (!user) return <Navigate to="/sign-in" replace />

  return (
    <div className="form-page">
      <title>{`Your account | ${site.name}`}</title>
      <section className="intro">
        <h1>Your stays</h1>
        <p>Signed in as {[user.displayName, user.email ?? user.phoneNumber].filter(Boolean).join(', ')}</p>
      </section>
      {error && <p role="alert" className="error">{error}</p>}
      {!stays && !error && <p role="status">Loading your stays…</p>}
      {stays?.length === 0 && <p>No upcoming stays. <Link to="/calendar">See open dates</Link></p>}
      {stays?.length > 0 && (
        <ul className="stays">
          {stays.map((stay) => (
            <li key={stay.id}>
              <div>
                <p><strong>{getProperty(stay.property)?.name}</strong></p>
                <p>{formatDate(stay.start)} to {formatDate(stay.end)}</p>
                <p className="rooms">{STATUS[stay.status]}</p>
              </div>
              {CAN_CANCEL.includes(stay.status) && (
                <button type="button" className="link-button" onClick={() => handleCancel(stay)}>Cancel</button>
              )}
            </li>
          ))}
        </ul>
      )}
      <p className="account__sign-out">
        <button type="button" className="link-button" onClick={() => signOut(auth)}>Sign out</button>
      </p>
    </div>
  )
}
