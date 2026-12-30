import { useEffect, useRef, useState } from 'react'
import Calendar from 'react-calendar'
import { Link, useSearchParams } from 'react-router-dom'
import LicenseNumbers from '../components/LicenseNumbers.jsx'
import { getProperty, properties, roomSummary } from '../data/properties.js'
import { site } from '../data/site.js'
import { useAuth } from '../lib/auth.js'
import { addDays, countNights, formatDate, toDateInput } from '../lib/dates.js'
import { sendEmail } from '../services/EmailService.js'
import { fetchReservations } from '../services/ReservationService.js'
import './calendar.css'

const EMPTY_FORM = { start: '', end: '', guests: '1', name: null, email: null, phone: null, message: '' }
const STATUS_LABEL = { booked: 'Taken', pending: 'Pending' }

function datesFrom(params) {
  const start = params.get('start') ?? ''
  const end = params.get('end') ?? ''
  const isDate = (value) => /^\d{4}-\d{2}-\d{2}$/.test(value)
  return isDate(start) && isDate(end) && start >= toDateInput(new Date()) && end > start ? { start, end } : {}
}

export default function BookingCalendar() {
  const [params, setParams] = useSearchParams()
  const property = getProperty(params.get('stay')) ?? properties[0]
  const [reservations, setReservations] = useState(null)
  const [loadError, setLoadError] = useState(null)
  const { user } = useAuth()
  // Dates come back in the address after signing in.
  const [picked, setForm] = useState(() => ({ ...EMPTY_FORM, ...datesFrom(params) }))
  // Until the guest types something, use the details from their account.
  const form = {
    ...picked,
    name: picked.name ?? user?.displayName ?? '',
    email: picked.email ?? user?.email ?? '',
    phone: picked.phone ?? user?.phoneNumber ?? '',
  }
  const [result, setResult] = useState(null)
  const [sending, setSending] = useState(false)
  const dialog = useRef(null)
  const today = toDateInput(new Date())

  const load = () =>
    fetchReservations().then(
      (data) => {
        setReservations(data)
        setLoadError(null)
      },
      (error) => setLoadError(error.message),
    )

  useEffect(() => {
    load()
  }, [])

  const taken = (reservations ?? []).filter((r) => r.property === property.id)
  // The check-out day isn't counted: the next guest can arrive that day.
  const statusOf = (day) => {
    const matches = taken.filter((r) => r.start <= day && day < r.end)
    return matches.find((r) => r.status === 'booked')?.status ?? matches[0]?.status
  }
  const isFree = (start, end) => !taken.some((r) => r.start < end && start < r.end)

  const { start, end } = form
  const choosingEnd = Boolean(start && !end)
  const isCheckOutOption = (day) => choosingEnd && day > start && isFree(start, day)
  const hasConflict = Boolean(start && (end ? end > start && !isFree(start, end) : statusOf(start)))

  function update(changes) {
    setForm((current) => ({ ...current, ...changes }))
    setResult(null)
  }

  const handleChange = (event) => update({ [event.target.name]: event.target.value })

  function handleDayClick(date) {
    const day = toDateInput(date)
    if (isCheckOutOption(day)) update({ end: day })
    else if (!statusOf(day)) update({ start: day, end: '' })
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!hasConflict) dialog.current.showModal()
  }

  async function handleConfirm() {
    setSending(true)
    try {
      const { status } = await sendEmail({ ...form, property: property.id })
      setResult({
        ok: true,
        message:
          status === 'pending'
            ? 'Your request is in. We’ll email you once it’s approved.'
            : `Almost done! We emailed ${form.email}. Open the link in it within 24 hours to confirm your request.`,
      })
      setForm(EMPTY_FORM)
    } catch (error) {
      setResult({ ok: false, message: error.message })
    }
    dialog.current.close()
    setSending(false)
    load()
  }

  const signInLink = `/sign-in?next=${encodeURIComponent(`/calendar?${new URLSearchParams({ stay: property.slug, start, end })}`)}`

  function tileClassName({ date, view }) {
    if (view !== 'month') return null
    const day = toDateInput(date)
    if (day === start) return 'day--start'
    if (day === end) return 'day--end'
    if (start && end && start < day && day < end) return 'day--between'
    const status = statusOf(day)
    return status ? `day--${status}` : null
  }

  function tileDisabled({ date, view }) {
    if (view !== 'month') return false
    const day = toDateInput(date)
    return Boolean(statusOf(day)) && !isCheckOutOption(day)
  }

  function tileContent({ date, view }) {
    if (view !== 'month') return null
    const day = toDateInput(date)
    const label = day === start ? 'Check in' : day === end ? 'Check out' : STATUS_LABEL[statusOf(day)]
    return label ? <span className="day__label">{label}</span> : null
  }

  return (
    <div className="schedule">
      <title>{`Book | ${site.name}`}</title>
      <section className="intro">
        <h1>Book your stay</h1>
        <p>Pick your check-in day, then your check-out day.</p>
      </section>

      <fieldset className="stay-picker">
        <legend>Stay</legend>
        {properties.map((p) => (
          <label key={p.slug}>
            <input
              type="radio"
              name="stay"
              checked={p.slug === property.slug}
              onChange={() => {
                setParams({ stay: p.slug }, { replace: true })
                update({ start: '', end: '' })
              }}
            />
            <span><strong>{p.name}</strong> {roomSummary(p)}</span>
          </label>
        ))}
      </fieldset>

      {loadError && (
        <p role="alert" className="error">
          {loadError} Call {site.manager.phone} or <button type="button" className="link-button" onClick={load}>try again</button>.
        </p>
      )}
      {!reservations && !loadError && <p role="status">Loading the calendar…</p>}

      {reservations && (
        <>
          <Calendar
            locale="en-US"
            calendarType="gregory"
            minDate={new Date(new Date().setHours(0, 0, 0, 0))}
            minDetail="year"
            showNeighboringMonth={false}
            value={null}
            onClickDay={handleDayClick}
            tileClassName={tileClassName}
            tileDisabled={tileDisabled}
            tileContent={tileContent}
          />
          <ul className="legend">
            <li><i className="legend__free" />Available</li>
            <li><i className="legend__pending" />Pending</li>
            <li><i className="legend__booked" />Taken</li>
          </ul>

          {!user && (
            <p className="sign-in-prompt">
              No account needed. Have one? <Link to={signInLink}>Sign in</Link>
            </p>
          )}
          <form className="form" onSubmit={handleSubmit}>
            <label>
              Check-in
              <input type="date" name="start" required min={today} value={start} onChange={(e) => update({ start: e.target.value, end: '' })} />
            </label>
            <label>
              Check-out
              <input type="date" name="end" required disabled={!start} min={start ? addDays(start, 1) : undefined} value={end} onChange={handleChange} />
            </label>
            {hasConflict && <p role="alert" className="error wide">Some of those nights aren’t available. Please choose other dates.</p>}
            <label>
              Name
              <input name="name" required maxLength="100" autoComplete="name" value={form.name} onChange={handleChange} />
            </label>
            <label>
              Email
              <input type="email" name="email" required maxLength="200" autoComplete="email" value={form.email} onChange={handleChange} />
            </label>
            <label>
              Phone (optional)
              <input type="tel" name="phone" maxLength="30" autoComplete="tel" value={form.phone} onChange={handleChange} />
            </label>
            <label>
              Guests
              <input type="number" name="guests" required min="1" max={property.maxGuests ?? 20} value={form.guests} onChange={handleChange} />
            </label>
            <label className="wide">
              Message (optional)
              <textarea name="message" rows="3" maxLength="1000" value={form.message} onChange={handleChange} />
            </label>
            <div className="wide">
              <button className="button">Request to book</button>
              <LicenseNumbers className="license" />
            </div>
          </form>
        </>
      )}
      <div role="status">
        {result && <p className={result.ok ? 'notice' : 'error'}>{result.message}</p>}
      </div>

      <dialog ref={dialog} className="confirm" aria-labelledby="confirm-title">
        <h2 id="confirm-title">Check your request</h2>
        {start && end && (
          <dl>
            <dt>Stay</dt><dd>{property.name}</dd>
            <dt>Check-in</dt><dd>{formatDate(start)}</dd>
            <dt>Check-out</dt><dd>{formatDate(end)}</dd>
            <dt>Nights</dt><dd>{countNights(start, end)}</dd>
            <dt>Guests</dt><dd>{form.guests}</dd>
            <dt>Name</dt><dd>{form.name}</dd>
            <dt>Email</dt><dd>{form.email}</dd>
          </dl>
        )}
        <p>
          {user?.emailVerified && user.email.toLowerCase() === form.email.toLowerCase()
            ? 'Your stay is booked once we approve it. We’ll email you either way.'
            : 'We’ll email you a link to confirm your request. Your stay is booked once we approve it.'}
        </p>
        <div className="confirm__actions">
          <button type="button" className="button button--secondary" onClick={() => dialog.current.close()} disabled={sending}>Go back</button>
          <button type="button" className="button" onClick={handleConfirm} disabled={sending}>{sending ? 'Sending…' : 'Send request'}</button>
        </div>
      </dialog>
    </div>
  )
}
