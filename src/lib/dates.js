// Dates as YYYY-MM-DD in local time, the format <input type="date"> uses.
export function toDateInput(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

export function addDays(value, days) {
  const [year, month, day] = value.split('-').map(Number)
  return toDateInput(new Date(year, month - 1, day + days))
}

const parse = (value) => {
  const [year, month, day] = value.split('-').map(Number)
  return new Date(year, month - 1, day)
}

// Rounded because a daylight-saving change makes one day 23 or 25 hours long.
export const countNights = (start, end) => Math.round((parse(end) - parse(start)) / 86_400_000)

export const formatDate = (value) =>
  parse(value).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })
