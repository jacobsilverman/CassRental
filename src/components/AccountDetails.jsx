import {
  EmailAuthProvider,
  PhoneAuthProvider,
  linkWithCredential,
  reauthenticateWithCredential,
  reload,
  sendEmailVerification,
  unlink,
  updatePassword,
  updatePhoneNumber,
  updateProfile,
  verifyBeforeUpdateEmail,
} from 'firebase/auth'
import { useEffect, useReducer, useState } from 'react'
import { authErrorMessage, toInternational, useRecaptcha } from '../lib/auth.js'
import { auth } from '../lib/firebase.js'
import { passwordProblem } from '../lib/password.js'
import NewPasswordFields from './NewPasswordFields.jsx'

const ERRORS = {
  'auth/invalid-credential': 'Your current password isn’t right.',
  'auth/wrong-password': 'Your current password isn’t right.',
  'auth/email-already-in-use': 'There’s already an account with that email.',
  other: 'We couldn’t save that. Please try again.',
}

const signsInWith = (user, provider) => user.providerData.some(({ providerId }) => providerId === provider)

// (619) 555-0123 for US numbers. Others stay as they are saved.
const formatPhone = (phone) => phone?.replace(/^\+1(\d{3})(\d{3})(\d{4})$/, '($1) $2-$3')

function EditForm({ field, user, onDone, onCancel }) {
  const [password, setPassword] = useState({ password: '', confirm: '' })
  const [newEmail, setNewEmail] = useState(user.email ?? '')
  const [tried, setTried] = useState(false)
  const [text, setText] = useState(null) // { id, phone } once a code is on its way
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(null)
  const { box, verifier } = useRecaptcha()

  const hasPassword = signsInWith(user, 'password')
  // Without an email there's nothing to sign in with but a phone, so adding one also sets a password.
  const setsPassword = field === 'password' || (field === 'email' && !user.email)
  // The number can only go if there's another way to sign in.
  const canRemovePhone = user.phoneNumber && user.providerData.length > 1
  const personal = [...(user.displayName ?? '').split(/\s+/), newEmail.split('@')[0]]

  // Each returns the message to show once it's saved, or nothing if there's another step.
  const save = {
    async name(values) {
      await updateProfile(user, { displayName: values.name.trim() })
      return 'Your name is saved.'
    },
    async email() {
      const email = newEmail.trim()
      if (!user.email) {
        await linkWithCredential(user, EmailAuthProvider.credential(email, password.password))
        // The email is saved by now, so a failure here shouldn't look like it wasn't.
        await sendEmailVerification(user).catch(console.error)
        return `Your email is saved. We sent a link to ${email} to confirm it’s yours.`
      }
      if (email.toLowerCase() === user.email?.toLowerCase()) return ''
      await verifyBeforeUpdateEmail(user, email)
      return `We sent a link to ${email}. Your email changes once you open it, and then you’ll need to sign in again.`
    },
    async phone(values) {
      if (text) {
        await updatePhoneNumber(user, PhoneAuthProvider.credential(text.id, values.code.trim()))
        return 'Your phone number is saved.'
      }
      if (!values.phone.trim()) {
        await unlink(user, 'phone')
        return 'Your phone number is removed.'
      }
      const phone = toInternational(values.phone)
      if (phone === user.phoneNumber) return ''
      setText({ phone, id: await new PhoneAuthProvider(auth).verifyPhoneNumber(phone, verifier()) })
      return undefined
    },
    async password() {
      await updatePassword(user, password.password)
      return 'Your password is changed.'
    },
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    setTried(true)
    const problem = setsPassword && passwordProblem({ ...password, personal })
    if (problem) return form.elements[problem].focus()

    const values = Object.fromEntries(new FormData(form))
    setBusy(true)
    setError(null)
    try {
      if (values.current) await reauthenticateWithCredential(user, EmailAuthProvider.credential(user.email, values.current))
      const message = await save[field](values)
      if (message !== undefined) return onDone(message)
    } catch (failure) {
      setError(authErrorMessage(failure, ERRORS))
    }
    return setBusy(false)
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      {field === 'name' && (
        <label className="wide">
          Name
          <input name="name" required autoFocus maxLength="100" pattern=".*\S.*" title="Enter your name" autoComplete="name" defaultValue={user.displayName ?? ''} />
        </label>
      )}
      {field === 'email' && (
        <label className="wide">
          Email
          <input type="email" name="email" required autoFocus maxLength="200" autoComplete="email" value={newEmail} onChange={(event) => setNewEmail(event.target.value)} />
        </label>
      )}
      {field === 'phone' && !text && (
        <label className="wide">
          Phone number
          <input type="tel" name="phone" required={!canRemovePhone} autoFocus autoComplete="tel" placeholder="(555) 555-5555" defaultValue={formatPhone(user.phoneNumber) ?? ''} aria-describedby="phone-note" />
          <span id="phone-note" className="account__note">
            We’ll text you a code to confirm a new number. Your carrier’s message rates may apply.
            {canRemovePhone && ' Leave this blank to remove your number.'}
          </span>
        </label>
      )}
      {text && (
        <label className="wide">
          Code we texted to {formatPhone(text.phone)}
          <input key="code" name="code" required autoFocus inputMode="numeric" autoComplete="one-time-code" pattern="\s*\d{6}\s*" title="The 6-digit code" />
        </label>
      )}
      {field !== 'name' && !text && hasPassword && (
        <label className="wide">
          Current password
          <input type="password" name="current" required autoFocus={field === 'password'} autoComplete="current-password" />
        </label>
      )}
      {setsPassword && (
        <NewPasswordFields
          label={hasPassword ? 'New password' : 'Password'}
          {...password}
          personal={personal}
          tried={tried}
          onChange={(event) => setPassword({ ...password, [event.target.name]: event.target.value })}
        />
      )}
      <div className="wide">
        <div ref={box} />
        <div role="alert">{error && <p className="error">{error}</p>}</div>
        <div className="confirm__actions">
          <button type="button" className="button button--secondary" onClick={onCancel} disabled={busy}>Cancel</button>
          <button className="button" disabled={busy}>{busy ? 'Saving…' : field === 'phone' && !text ? 'Continue' : 'Save'}</button>
        </div>
      </div>
    </form>
  )
}

/** Everything saved to the guest's account, with a way to change each part. */
export default function AccountDetails({ user }) {
  const [editing, setEditing] = useState(null)
  const [last, setLast] = useState(null) // the field edited last, so its button gets the focus back
  const [message, setMessage] = useState(null)
  // Firebase changes the same user object in place, so React has to be told.
  const [, refresh] = useReducer((count) => count + 1, 0)

  // Picks up changes made elsewhere. Firebase signs the guest out here if their email has changed.
  useEffect(() => {
    reload(user).then(refresh, console.error)
  }, [user])

  function open(field) {
    setMessage(null)
    setEditing(field)
    setLast(field)
  }

  const rows = [
    ['name', 'Name', user.displayName],
    ['email', 'Email', user.email],
    ['phone', 'Phone', formatPhone(user.phoneNumber)],
    // Passwords can't be read back, and people who use Google or a phone don't have one.
    ...(signsInWith(user, 'password') ? [['password', 'Password', '••••••••']] : []),
  ]

  return (
    <section className="account__section">
      <h2>Your details</h2>
      <div role="status">{message && <p className="account__saved">{message}</p>}</div>
      <ul role="list" className="details">
        {rows.map(([field, label, value]) => (
          <li key={field}>
            {editing === field ? (
              <EditForm
                field={field}
                user={user}
                onCancel={() => setEditing(null)}
                onDone={(saved) => {
                  setMessage(saved)
                  setEditing(null)
                }}
              />
            ) : (
              <>
                <div>
                  <p className="rooms">{label}</p>
                  <p>{field === 'password' ? <><span aria-hidden="true">{value}</span><span className="visually-hidden">Hidden</span></> : value || 'Not added'}</p>
                </div>
                <button type="button" className="link-button" autoFocus={field === last} aria-label={`${value ? 'Edit' : 'Add'} ${label.toLowerCase()}`} onClick={() => open(field)}>
                  {value ? 'Edit' : 'Add'}
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
      <p className="account__note">New booking requests start with these details. Stays you’ve already requested keep the ones you sent.</p>
    </section>
  )
}
