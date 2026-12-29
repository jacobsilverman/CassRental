import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="intro">
      <title>Page not found</title>
      <h1>Page not found</h1>
      <p><Link to="/">See both stays</Link></p>
    </section>
  )
}
