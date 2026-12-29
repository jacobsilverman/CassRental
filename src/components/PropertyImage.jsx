// Shows a photo, or a labelled placeholder until one is added in data/properties.js.
export default function PropertyImage({ image, name }) {
  if (!image) return <div className="photo photo--empty">{name}: photo to come</div>
  return <img className="photo" src={image.src} alt={image.alt} loading="lazy" />
}
