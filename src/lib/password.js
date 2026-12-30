// Firebase has its own password policy, which is what enforces this. See "Sign-in" in the README.
// `personal` is what the password shouldn't include, such as a name or email address.
export function passwordRules(password, personal) {
  const lower = password.toLowerCase()
  // Very short names would rule out too many good passwords.
  const words = personal.map((word) => word.trim().toLowerCase()).filter((word) => word.length > 2)
  return [
    ['At least 8 characters', password.length >= 8],
    ['An uppercase and a lowercase letter', /[A-Z]/.test(password) && /[a-z]/.test(password)],
    ['A number', /\d/.test(password)],
    ['A symbol, such as ! or ?', /[^A-Za-z0-9\s]/.test(password)],
    ['Doesn’t include your name or email', password !== '' && !words.some((word) => lower.includes(word))],
  ]
}

/** The field that needs fixing, 'password' or 'confirm', or null if both are fine. */
export function passwordProblem({ password, confirm, personal }) {
  if (!passwordRules(password, personal).every(([, met]) => met)) return 'password'
  return password === confirm ? null : 'confirm'
}
