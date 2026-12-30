import { useState } from 'react'
import { passwordRules } from '../lib/password.js'

/** Password, its rules and a second box to confirm it. `tried` is true once the form has been submitted. */
export default function NewPasswordFields({ label = 'Password', password, confirm, personal, tried, onChange }) {
  const [show, setShow] = useState(false)
  const rules = passwordRules(password, personal)
  const strong = rules.every(([, met]) => met)
  const showMismatch = password !== confirm && (tried || confirm.length >= password.length) && confirm !== ''
  const passwordType = show ? 'text' : 'password'

  return (
    <>
      <div className="wide">
        <label>
          {label}
          <input type={passwordType} name="password" required maxLength="128" autoComplete="new-password" aria-describedby="password-rules" aria-invalid={tried && !strong} value={password} onChange={onChange} />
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
          <input type={passwordType} name="confirm" required maxLength="128" autoComplete="new-password" aria-describedby="password-match" aria-invalid={showMismatch} value={confirm} onChange={onChange} />
        </label>
        <div id="password-match" role="status">
          {showMismatch && <p className="error">The passwords don’t match.</p>}
        </div>
      </div>
      <label className="wide show-password">
        <input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} />
        Show passwords
      </label>
    </>
  )
}
