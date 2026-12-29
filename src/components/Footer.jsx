import { Link } from 'react-router-dom'
import { properties, roomSummary } from '../data/properties.js'
import { site } from '../data/site.js'

export default function Footer() {
  const { manager } = site
  const phoneDigits = manager.phone.replace(/\D/g, '')

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__columns">
          <section>
            <h2>{site.name}</h2>
            <p>Perfect beach property only two blocks from the sand. Tons of beach amenities and top of the line furniture and appliances.</p>
            <p>{site.address ?? site.area}</p>
          </section>
          <section>
            <h2>Contact</h2>
            <ul>
              <li>Property manager</li>
              <li>{manager.name}</li>
              <li><a href={`tel:+1${phoneDigits}`}>{manager.phone}</a></li>
              <li><a href={`mailto:${manager.email}`}>{manager.email}</a></li>
              <li><Link to="/contact">Send a message</Link></li>
            </ul>
          </section>
          <section>
            <h2>Stays</h2>
            <ul>
              {properties.map((p) => (
                <li key={p.slug}>
                  <Link to={`/stays/${p.slug}`}>{p.name}</Link>
                  <div>
                    {roomSummary(p)}
                    {p.airbnbUrl && <>{' · '}<a href={p.airbnbUrl} aria-label={`${p.name} on Airbnb`}>Airbnb</a></>}
                  </div>
                </li>
              ))}
              <li><Link to="/calendar">Request dates</Link></li>
            </ul>
          </section>
          <section>
            <h2>Nearby</h2>
            <ul>
              {site.nearby.map((place) => (
                <li key={place}>
                  <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place}, San Diego, CA`)}`}>{place}</a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
      <div className="site-footer__legal">
        <p>© {new Date().getFullYear()} {site.name}</p>
        {site.licenseNumber && <p>San Diego short-term rental license {site.licenseNumber}</p>}
      </div>
    </footer>
  )
}
