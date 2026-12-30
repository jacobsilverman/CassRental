import { useState } from 'react'
import { passwordProblem } from '../lib/password.js'
import NewPasswordFields from './NewPasswordFields.jsx'

const EMPTY = { firstName: '', lastName: '', password: '', confirm: '' }

export default function CreateAccountForm({ email, onEmailChange, busy, onSubmit }) {
  const [form, setForm] = useState(EMPTY)
  const [tried, setTried] = useState(false)

  const { firstName, lastName, password, confirm } = form
  const personal = [firstName, lastName, email.split('@')[0]]

  const handleChange = (event) => setForm({ ...form, [event.target.name]: event.target.value })

  function handleSubmit(event) {
    event.preventDefault()
    setTried(true)
    const problem = passwordProblem({ password, confirm, personal })
    if (problem) event.currentTarget.elements[problem].focus()
    else onSubmit({ name: `${firstName.trim()} ${lastName.trim()}`, password })
  }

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
      <NewPasswordFields password={password} confirm={confirm} personal={personal} tried={tried} onChange={handleChange} />
      <div className="wide">
        <button className="button" disabled={busy}>{busy ? 'Creating…' : 'Create account'}</button>
      </div>
    </form>
  )
}
