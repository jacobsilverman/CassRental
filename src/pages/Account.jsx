import { signOut } from 'firebase/auth'
import { useEffect, useRef, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import AccountDetails from '../components/AccountDetails.jsx'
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
  const [chosen, setChosen] = useState(null) // the stay in the dialog
  const [cancelling, setCancelling] = useState(false)
  const dialog = useRef(null)
  const uid = user?.uid

  const load = () => fetchMyReservations().then(setStays, (failure) => setError(failure.message))

  useEffect(() => {
    if (uid) load()
  }, [uid])

  function askToCancel(stay) {
    setChosen(stay)
    dialog.current.showModal()
  }

  async function handleCancel() {
    setCancelling(true)
    setError(null)
    try {
      await cancelReservation(chosen.id)
    } catch (failure) {
      setError(failure.message)
    }
    dialog.current.close()
    setCancelling(false)
    load()
  }

  if (loading) return <p role="status">Loading…</p>
  if (!user) return <Navigate to="/sign-in" replace />

  return (
    <div className="form-page">
      <title>{`Your account | ${site.name}`}</title>
      <section className="intro">
        <h1>Your account</h1>
      </section>
      <AccountDetails user={user} />
      <h2>Your stays</h2>
      {error && <p role="alert" className="error">{error}</p>}
      {!stays && !error && <p role="status">Loading your stays…</p>}
      {stays?.length === 0 && <p className="account__empty">No upcoming stays. <Link to="/calendar">See open dates</Link></p>}
      {stays?.length > 0 && (
        <ul className="stays">
          {stays.map((stay) => (
            <li key={stay.id}>
              <div>
                <p><strong>{getProperty(stay.property)?.name}</strong></p>
                <p>{formatDate(stay.start)} to {formatDate(stay.end)}, {stay.guests} {stay.guests === 1 ? 'guest' : 'guests'}</p>
                <p className="rooms">{STATUS[stay.status]}</p>
              </div>
              {CAN_CANCEL.includes(stay.status) && (
                <button type="button" className="link-button" onClick={() => askToCancel(stay)}>Cancel</button>
              )}
            </li>
          ))}
        </ul>
      )}
      <p className="account__sign-out">
        <button type="button" className="link-button" onClick={() => signOut(auth)}>Sign out</button>
      </p>

      <dialog ref={dialog} className="confirm" aria-labelledby="cancel-title">
        <h2 id="cancel-title">Cancel this stay?</h2>
        {chosen && <p>{getProperty(chosen.property)?.name}, {formatDate(chosen.start)} to {formatDate(chosen.end)}</p>}
        <div className="confirm__actions">
          <button type="button" className="button button--secondary" onClick={() => dialog.current.close()} disabled={cancelling}>Keep stay</button>
          <button type="button" className="button" onClick={handleCancel} disabled={cancelling}>{cancelling ? 'Cancelling…' : 'Cancel stay'}</button>
        </div>
      </dialog>
    </div>
  )
}
