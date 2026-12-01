import Reveal, { Lines } from '../components/Reveal.jsx'
import { Arrow } from '../components/Icons.jsx'
import { gallery } from '../data/site.js'
import './Gallery.css'

const rowA = gallery.slice(0, 5)
const rowB = gallery.slice(5)

function Row({ images, reverse }) {
  // Rendered twice so the loop is seamless.
  return (
    <div className={`marquee ${reverse ? 'marquee--reverse' : ''}`}>
      <div className="marquee__track">
        {[...images, ...images].map((src, i) => (
          <figure className="marquee__item" key={i} aria-hidden={i >= images.length}>
            <img src={src} alt="" loading="lazy" />
          </figure>
        ))}
      </div>
    </div>
  )
}

export default function Gallery() {
  return (
    <section className="section gallery" id="gallery">
      <div className="container gallery__head">
        <div>
          <Reveal as="p" className="eyebrow">Gallery</Reveal>
          <Lines className="title gallery__title" lines={[<>Moments at <em>Sky Square</em></>]} />
        </div>
        <Reveal delay={150}>
          <a href="/photo-gallery" className="link">
            View the full gallery <Arrow width={16} height={16} />
          </a>
        </Reveal>
      </div>

      <Reveal variant="fade" className="gallery__rows">
        <Row images={rowA} />
        <Row images={rowB} reverse />
      </Reveal>
    </section>
  )
}
