import { request } from './api.js'

/**
 * Dates that can't be booked, without any guest details.
 * @returns {Promise<Array<{ property: string, start: string, end: string, status: 'pending' | 'booked' }>>}
 */
export const fetchReservations = () => request('/reservations')

/** The signed-in guest's own upcoming reservations. */
export const fetchMyReservations = () => request('/my-reservations', { signedIn: true })

export const cancelReservation = (id) =>
  request(`/my-reservations/${encodeURIComponent(id)}/cancel`, { method: 'POST', signedIn: true })
