import { site } from '../data/site.js'

export default function LocationMap() {
  const query = encodeURIComponent(site.mapLocation)
  return (
    <section className="location" aria-labelledby="location">
      <h2 id="location">Location</h2>
      <iframe
        className="map"
        title={`Google map of ${site.name}`}
        src={`https://www.google.com/maps?q=${query}&z=15&output=embed`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
      <p><a href={`https://www.google.com/maps/search/?api=1&query=${query}`}>Open in Google Maps</a></p>
    </section>
  )
}
