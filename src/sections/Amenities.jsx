import Reveal, { Lines } from '../components/Reveal.jsx'
import { ArrowUpRight } from '../components/Icons.jsx'
import { amenities } from '../data/site.js'
import './Amenities.css'

export default function Amenities() {
  return (
    <section className="section amenities" id="amenities">
      <div className="container">
        <header className="amenities__head">
          <div>
            <Reveal as="p" className="eyebrow">Beyond the hall</Reveal>
            <Lines className="title amenities__title" lines={['Everything else,', <><em>already</em> handled.</>]} />
          </div>
          <Reveal as="p" className="lede" delay={150}>
            Catering, dining, parking and round-the-clock security — all under one roof, so planning your event stays
            simple.
          </Reveal>
        </header>

        <div className="amenities__grid">
          {amenities.map((a, i) => (
            <Reveal as="a" href={a.href} key={a.title} className="amenity" delay={i * 120}>
              <div className="amenity__img">
                <img src={a.image} alt="" loading="lazy" />
              </div>
              <div className="amenity__body">
                <h3>
                  {a.title}
                  <ArrowUpRight />
                </h3>
                <p>{a.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
