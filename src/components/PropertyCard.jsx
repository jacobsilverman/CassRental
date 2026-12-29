import { Link } from 'react-router-dom'
import { roomSummary } from '../data/properties.js'
import PropertyImage from './PropertyImage.jsx'

export default function PropertyCard({ property }) {
  return (
    <article className="card">
      <PropertyImage image={property.images[0]} name={property.name} />
      <h3><Link to={`/stays/${property.slug}`}>{property.name}</Link></h3>
      <p className="rooms">{roomSummary(property)}</p>
      <p>{property.summary}</p>
    </article>
  )
}
