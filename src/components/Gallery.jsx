import { useEffect, useRef, useState } from 'react'
import PropertyImage from './PropertyImage.jsx'

const SWIPE_DISTANCE = 40

// One large photo with previous/next controls and a strip of thumbnails.
// Also responds to the left/right arrow keys and to swipes.
export default function Gallery({ images, name }) {
  const [index, setIndex] = useState(0)
  const strip = useRef(null)
  const touchStart = useRef(null)

  // Keep the current thumbnail in view, scrolling only the strip and not the page.
  useEffect(() => {
    const thumb = strip.current?.children[index]
    if (!thumb) return
    strip.current.scrollLeft = thumb.offsetLeft - (strip.current.clientWidth - thumb.clientWidth) / 2
  }, [index])

  if (images.length === 0) {
    return <section className="gallery" aria-label="Photos"><PropertyImage name={name} /></section>
  }

  const move = (step) => setIndex((i) => (i + step + images.length) % images.length)

  function handleKeyDown(event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    move(event.key === 'ArrowRight' ? 1 : -1)
  }

  function handleTouchStart(event) {
    const { clientX, clientY } = event.touches[0]
    touchStart.current = event.touches.length === 1 ? { x: clientX, y: clientY } : null
  }

  function handleTouchEnd(event) {
    if (!touchStart.current) return
    const { clientX, clientY } = event.changedTouches[0]
    const dx = clientX - touchStart.current.x
    const dy = clientY - touchStart.current.y
    touchStart.current = null
    if (Math.abs(dx) > SWIPE_DISTANCE && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1)
  }

  return (
    <section className="gallery" aria-label="Photos" onKeyDown={handleKeyDown}>
      <div className="gallery__main" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
        <PropertyImage image={images[index]} name={name} />
        {images.length > 1 && (
          <>
            <button type="button" className="gallery__arrow gallery__arrow--prev" aria-label="Previous photo" onClick={() => move(-1)}>
              <Chevron d="M15 5l-7 7 7 7" />
            </button>
            <button type="button" className="gallery__arrow gallery__arrow--next" aria-label="Next photo" onClick={() => move(1)}>
              <Chevron d="M9 5l7 7-7 7" />
            </button>
          </>
        )}
        <p className="gallery__count" aria-live="polite">{index + 1} of {images.length}</p>
      </div>
      {images.length > 1 && (
        <div className="gallery__strip" ref={strip}>
          {images.map((image, i) => (
            <button
              type="button"
              key={image.src}
              className="gallery__thumb"
              aria-label={`Show photo ${i + 1}: ${image.alt}`}
              aria-current={i === index}
              onClick={() => setIndex(i)}
            >
              <img src={image.src} alt="" />
            </button>
          ))}
        </div>
      )}
    </section>
  )
}

function Chevron({ d }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  )
}
