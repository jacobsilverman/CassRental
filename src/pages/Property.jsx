import { Link, Navigate, useParams } from 'react-router-dom'
import Amenities from '../components/Amenities.jsx'
import CheckoutSteps from '../components/CheckoutSteps.jsx'
import Gallery from '../components/Gallery.jsx'
import HouseRules from '../components/HouseRules.jsx'
import LicenseNumbers from '../components/LicenseNumbers.jsx'
import LocationMap from '../components/LocationMap.jsx'
import { getProperty, roomSummary } from '../data/properties.js'
import { site } from '../data/site.js'
import NotFound from './NotFound.jsx'

export default function Property() {
  const { slug } = useParams()
  const property = getProperty(slug)
  if (!property) return <NotFound />
  if (property.slug !== slug) return <Navigate to={`/stays/${property.slug}`} replace />

  const { name, description, images, amenities, maxGuests, airbnbUrl } = property
  return (
    <>
      <title>{`${name} | ${site.name}`}</title>
      <section className="intro intro--stay">
        <h1>{name}</h1>
        <p className="rooms">
          {roomSummary(property)}{maxGuests && `, sleeps ${maxGuests}`}
        </p>
        <p>{description}</p>
        <div className="actions">
          <Link className="button" to={`/calendar?stay=${slug}`}>Request dates</Link>
          {airbnbUrl && <a className="button button--secondary" href={airbnbUrl}>View on Airbnb</a>}
        </div>
        <LicenseNumbers className="license" />
      </section>
      <Gallery key={slug} images={images} name={name} />
      {amenities.length > 0 && <Amenities groups={amenities} />}
      <HouseRules maxGuests={maxGuests} />
      <CheckoutSteps propertyId={property.id} />
      <LocationMap />
    </>
  )
}
