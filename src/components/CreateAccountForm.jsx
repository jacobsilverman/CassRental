import { useState } from 'react'

const EMPTY = { firstName: '', lastName: '', password: '', confirm: '' }

// Firebase has its own password policy, which is what enforces this. See "Sign-in" in the README.
function passwordRules(password, personal) {
  const lower = password.toLowerCase()
  return [
    ['At least 8 characters', password.length >= 8],
    ['An uppercase and a lowercase letter', /[A-Z]/.test(password) && /[a-z]/.test(password)],
    ['A number', /\d/.test(password)],
    ['A symbol, such as ! or ?', /[^A-Za-z0-9\s]/.test(password)],
    ['Doesn’t include your name or email', password !== '' && !personal.some((word) => lower.includes(word))],
  ]
}

export default function CreateAccountForm({ email, onEmailChange, busy, onSubmit }) {
  const [form, setForm] = useState(EMPTY)
  const [show, setShow] = useState(false)
  const [tried, setTried] = useState(false)

  const { firstName, lastName, password, confirm } = form
  // Very short names would rule out too many good passwords.
  const personal = [firstName, lastName, email.split('@')[0]].map((word) => word.trim().toLowerCase()).filter((word) => word.length > 2)
  const rules = passwordRules(password, personal)
  const strong = rules.every(([, met]) => met)
  const matches = password === confirm
  const showMismatch = !matches && (tried || confirm.length >= password.length) && confirm !== ''

  const handleChange = (event) => setForm({ ...form, [event.target.name]: event.target.value })

  function handleSubmit(event) {
    event.preventDefault()
    setTried(true)
    const { elements } = event.currentTarget
    if (!strong) elements.password.focus()
    else if (!matches) elements.confirm.focus()
    else onSubmit({ name: `${firstName.trim()} ${lastName.trim()}`, password })
  }

  const passwordType = show ? 'text' : 'password'

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label>
        First name
        <input name="firstName" required maxLength="50" pattern=".*\S.*" title="Enter your first name" autoComplete="given-name" value={firstName} onChange={handleChange} />
      </label>
      <label>
        Last name
        <input name="lastName" required maxLength="49" pattern=".*\S.*" title="Enter your last name" autoComplete="family-name" value={lastName} onChange={handleChange} />
      </label>
      <label className="wide">
        Email
        <input type="email" name="email" required autoComplete="email" value={email} onChange={(e) => onEmailChange(e.target.value)} />
      </label>
      <div className="wide">
        <label>
          Password
          <input type={passwordType} name="password" required maxLength="128" autoComplete="new-password" aria-describedby="password-rules" aria-invalid={tried && !strong} value={password} onChange={handleChange} />
        </label>
        <ul id="password-rules" role="list" className="password-rules">
          {rules.map(([label, met]) => (
            <li key={label} className={met ? 'met' : tried ? 'unmet' : undefined}>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {met ? <path d="M5 12.5l4.5 4.5L19 7.5" /> : <circle cx="12" cy="12" r="5" />}
              </svg>
              {label}
              {met && <span className="visually-hidden"> (done)</span>}
            </li>
          ))}
        </ul>
        <div role="status">
          {tried && !strong && <p className="error">Your password needs everything on this list.</p>}
        </div>
      </div>
      <div className="wide">
        <label>
          Confirm password
          <input type={passwordType} name="confirm" required maxLength="128" autoComplete="new-password" aria-describedby="password-match" aria-invalid={showMismatch} value={confirm} onChange={handleChange} />
        </label>
        <div id="password-match" role="status">
          {showMismatch && <p className="error">The passwords don’t match.</p>}
        </div>
      </div>
      <label className="wide show-password">
        <input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} />
        Show passwords
      </label>
      <div className="wide">
        <button className="button" disabled={busy}>{busy ? 'Creating…' : 'Create account'}</button>
      </div>
    </form>
  )
}
