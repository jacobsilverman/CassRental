import {
  GoogleAuthProvider,
  RecaptchaVerifier,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPhoneNumber,
  signInWithPopup,
  updateProfile,
} from 'firebase/auth'
import { useEffect, useRef, useState } from 'react'
import { Navigate, useSearchParams } from 'react-router-dom'
import CreateAccountForm from '../components/CreateAccountForm.jsx'
import { site } from '../data/site.js'
import { authErrorMessage, useAuth } from '../lib/auth.js'
import { auth } from '../lib/firebase.js'
import './sign-in.css'

// Only paths on this site, so a crafted link can't send people elsewhere.
const safePath = (path) => (/^\/(?![/\\])/.test(path ?? '') ? path : '/account')

// US numbers can be typed without a country code.
function toInternational(phone) {
  const digits = phone.replace(/\D/g, '')
  if (phone.trim().startsWith('+')) return `+${digits}`
  return digits.length === 11 && digits.startsWith('1') ? `+${digits}` : `+1${digits}`
}

export default function SignIn() {
  const { user, loading } = useAuth()
  const [params] = useSearchParams()
  const [mode, setMode] = useState('sign-in') // 'sign-in', 'create' or 'phone'
  const [email, setEmail] = useState('')
  const [code, setCode] = useState(null) // set once a text message is on its way
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState(null)
  const recaptchaBox = useRef(null)
  const recaptcha = useRef(null)

  useEffect(() => () => recaptcha.current?.clear(), [])

  // A new account is signed in before its name is saved, so wait for that too.
  if (user && !busy) return <Navigate to={safePath(params.get('next'))} replace />

  async function run(task) {
    setBusy(true)
    setMessage(null)
    try {
      await task()
    } catch (error) {
      const text = authErrorMessage(error)
      setMessage(text && { ok: false, text })
    }
    setBusy(false)
  }

  function switchTo(next) {
    setMode(next)
    setCode(null)
    setMessage(null)
  }

  function handleEmail(event) {
    event.preventDefault()
    const password = new FormData(event.currentTarget).get('password')
    run(() => signInWithEmailAndPassword(auth, email, password))
  }

  function handleCreate({ name, password }) {
    run(async () => {
      const { user: created } = await createUserWithEmailAndPassword(auth, email, password)
      // The account works without a name, so a failure here shouldn't look like a failed sign-up.
      await updateProfile(created, { displayName: name }).catch(console.error)
    })
  }

  function handleReset() {
    if (!email) return setMessage({ ok: false, text: 'Enter your email above first.' })
    return run(async () => {
      await sendPasswordResetEmail(auth, email)
      setMessage({ ok: true, text: `If ${email} has an account, a link to reset the password is on its way.` })
    })
  }

  function handlePhone(event) {
    event.preventDefault()
    const phone = toInternational(new FormData(event.currentTarget).get('phone'))
    run(async () => {
      // reCAPTCHA can be used once per element, so each try gets a new one.
      recaptcha.current?.clear()
      const element = recaptchaBox.current.appendChild(document.createElement('div'))
      recaptcha.current = new RecaptchaVerifier(auth, element, { size: 'invisible' })
      setCode(await signInWithPhoneNumber(auth, phone, recaptcha.current))
    })
  }

  function handleCode(event) {
    event.preventDefault()
    const digits = new FormData(event.currentTarget).get('code').trim()
    run(() => code.confirm(digits))
  }

  const creating = mode === 'create'

  return (
    <div className="form-page sign-in">
      <title>{`${creating ? 'Create an account' : 'Sign in'} | ${site.name}`}</title>
      <section className="intro">
        <h1>{creating ? 'Create an account' : 'Sign in'}</h1>
        <p>Optional. An account lets you see and cancel your stays.</p>
      </section>

      {!auth && <p role="alert" className="error">Sign-in isn’t set up yet. You can still book without it.</p>}

      {auth && !loading && (
        <>
          <button type="button" className="button button--outline" disabled={busy} onClick={() => run(() => signInWithPopup(auth, new GoogleAuthProvider()))}>
            Continue with Google
          </button>
          <button type="button" className="button button--outline" disabled={busy} onClick={() => switchTo(mode === 'phone' ? 'sign-in' : 'phone')}>
            {mode === 'phone' ? 'Continue with email' : 'Continue with phone'}
          </button>
          <p className="divider">or</p>

          {creating && (
            <>
              <CreateAccountForm email={email} onEmailChange={setEmail} busy={busy} onSubmit={handleCreate} />
              <div className="sign-in__links sign-in__switch">
                <button type="button" className="link-button" onClick={() => switchTo('sign-in')}>I already have an account</button>
              </div>
            </>
          )}

          {mode === 'sign-in' && (
            <form className="form" onSubmit={handleEmail}>
              <label className="wide">
                Email
                <input type="email" name="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
              </label>
              <label className="wide">
                Password
                <input type="password" name="password" required autoComplete="current-password" />
              </label>
              <div className="wide">
                <button className="button" disabled={busy}>Sign in</button>
              </div>
              <div className="wide sign-in__links">
                <button type="button" className="link-button" onClick={() => switchTo('create')}>Create an account</button>
                <button type="button" className="link-button" disabled={busy} onClick={handleReset}>Forgot password?</button>
              </div>
            </form>
          )}

          {mode === 'phone' && !code && (
            <form className="form" onSubmit={handlePhone}>
              <label className="wide">
                Phone number
                <input type="tel" name="phone" required autoComplete="tel" placeholder="(555) 555-5555" />
              </label>
              <div className="wide">
                <button className="button" disabled={busy}>Text me a code</button>
                <p className="form-note">Your carrier’s message rates may apply.</p>
              </div>
            </form>
          )}

          {mode === 'phone' && code && (
            <form className="form" onSubmit={handleCode}>
              <label className="wide">
                Code from the text message
                <input name="code" required inputMode="numeric" autoComplete="one-time-code" pattern="\s*\d{6}\s*" title="The 6-digit code" />
              </label>
              <div className="wide">
                <button className="button" disabled={busy}>Sign in</button>
              </div>
              <div className="wide sign-in__links">
                <button type="button" className="link-button" onClick={() => switchTo('phone')}>Use a different number</button>
              </div>
            </form>
          )}
        </>
      )}
      <div ref={recaptchaBox} />
      <div role="status">{message && <p className={message.ok ? 'form-note' : 'error'}>{message.text}</p>}</div>
    </div>
  )
}
