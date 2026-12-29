import { useState } from 'react'
import { site } from '../data/site.js'
import { sendContactMessage } from '../services/EmailService.js'

export default function Contact() {
  const [status, setStatus] = useState({ state: 'idle' })
  const { manager } = site

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    setStatus({ state: 'sending' })
    try {
      await sendContactMessage(Object.fromEntries(new FormData(form)))
      form.reset()
      setStatus({ state: 'sent' })
    } catch (error) {
      setStatus({ state: 'error', message: error.message })
    }
  }

  return (
    <div className="form-page">
      <title>{`Contact us | ${site.name}`}</title>
      <section className="intro">
        <h1>Contact us</h1>
        <p>Send us a message and we’ll reply by email.</p>
      </section>
      <form className="form" onSubmit={handleSubmit}>
        <label className="wide">
          Your email
          <input type="email" name="email" required maxLength="200" autoComplete="email" />
        </label>
        <label className="wide">
          Topic
          <input name="topic" required maxLength="120" pattern=".*\S.*" title="Enter a topic" />
        </label>
        <label className="wide">
          Message
          <textarea name="message" required rows="7" maxLength="3000" />
        </label>
        <div className="wide">
          <button className="button" disabled={status.state === 'sending'}>
            {status.state === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          <div role="status">
            {status.state === 'sent' && <p className="form-note">Thanks! Your message was sent.</p>}
            {status.state === 'error' && (
              <p className="error">
                {status.message} You can also write to <a href={`mailto:${manager.email}`}>{manager.email}</a>.
              </p>
            )}
          </div>
        </div>
      </form>
      <p className="contact-direct">
        Prefer to talk? Call {manager.name} at{' '}
        <a href={`tel:+1${manager.phone.replace(/\D/g, '')}`}>{manager.phone}</a>.
      </p>
    </div>
  )
}
