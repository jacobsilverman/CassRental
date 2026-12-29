import { request } from './api.js'

const post = (path, info) =>
  request(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(info),
  })

/**
 * Requests a booking and holds the dates as pending.
 * Resolves with status 'unverified' if they still need to confirm by email, or 'pending' if not.
 * The email itself is written in CassRentalBackend/server.js.
 * @param {{ property, start, end, guests, name, email, phone, message }} info
 */
export const sendEmail = (info) => post('/send-email', info)

/**
 * Emails a Contact page message to the property manager.
 * @param {{ email, topic, message }} info
 */
export const sendContactMessage = (info) => post('/contact', info)
