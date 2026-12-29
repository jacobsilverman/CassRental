import LocationMap from '../components/LocationMap.jsx'
import PropertyCard from '../components/PropertyCard.jsx'
import { properties } from '../data/properties.js'
import { site } from '../data/site.js'

export default function Home() {
  return (
    <>
      <title>{`${site.name} | ${site.area}`}</title>
      <section className="intro">
        <h1>Stay on Cass Street in Pacific Beach</h1>
        <p>Two separate rentals at one Pacific Beach location: <br />4562 Cass Street, San Diego, CA 92109</p>
      </section>
      <section aria-labelledby="stays">
        <h2 id="stays">Choose your stay</h2>
        <div className="cards">
          {properties.map((p) => <PropertyCard key={p.slug} property={p} />)}
        </div>
      </section>
      <LocationMap />
    </>
  )
}
