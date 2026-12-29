import { Link, useParams } from 'react-router-dom'
import Gallery from '../components/Gallery.jsx'
import LocationMap from '../components/LocationMap.jsx'
import { getProperty, roomSummary } from '../data/properties.js'
import { site } from '../data/site.js'
import NotFound from './NotFound.jsx'

export default function Property() {
  const { slug } = useParams()
  const property = getProperty(slug)
  if (!property) return <NotFound />

  const { name, summary, images, amenities, maxGuests, airbnbUrl } = property
  return (
    <>
      <title>{`${name} | ${site.name}`}</title>
      <section className="intro">
        <h1>{name}</h1>
        <p className="rooms">
          {roomSummary(property)}{maxGuests && `, sleeps ${maxGuests}`}
        </p>
        <p>{summary}</p>
        <div className="actions">
          <Link className="button" to={`/calendar?stay=${slug}`}>Request dates</Link>
          {airbnbUrl && <a href={airbnbUrl}>View on Airbnb</a>}
        </div>
      </section>
      <Gallery key={slug} images={images} name={name} />
      {amenities.length > 0 && (
        <section>
          <h2>What’s included</h2>
          <ul>{amenities.map((a) => <li key={a}>{a}</li>)}</ul>
        </section>
      )}
      <LocationMap />
    </>
  )
}
