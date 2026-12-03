import Reveal, { Lines } from '../components/Reveal.jsx'
import { ArrowUpRight } from '../components/Icons.jsx'
import { amenities } from '../data/site.js'
import './Amenities.css'

/*
 * Amenities — "Everything else, already handled.": one wide row per amenity,
 * the words on one side and a tall photo on the other, alternating
 * (left, right, left) down the page.
 */

// the heading and link for each row, in the order of the amenities data
const ROWS = [
  { heading: ['Menus for every occasion.', 'Taste and hygiene first.'], link: 'Discover catering' },
  { heading: ['Fine dining,', 'right on site.'], link: 'Visit the restaurant' },
  { heading: ['Arrive easy.', 'Leave the parking to us.'], link: 'Plan your visit' },
]

export default function Amenities() {
  return (
    <section className="section amenities" id="amenities">
      <div className="container">
        <header className="amenities__head">
          <Lines className="title amenities__title" lines={['Everything else,', <><em>already</em> handled.</>]} />
        </header>

        <div className="amenities__rows">
          {amenities.map((a, i) => {
            const row = ROWS[i] || { heading: [a.title, ''], link: 'Discover more' }
            return (
              <article className={`amenity ${i % 2 ? 'amenity--flip' : ''}`} key={a.title}>
                <Reveal className="amenity__body">
                  <p className="amenity__eyebrow">{a.title}</p>
                  <h3>
                    {row.heading[0]} <em>{row.heading[1]}</em>
                  </h3>
                  <p className="amenity__text">{a.text}</p>
                  <a href={a.href} className="amenity__link">
                    {row.link} <ArrowUpRight width={16} height={16} />
                  </a>
                </Reveal>
                <Reveal as="a" href={a.href} className="amenity__img" delay={120} aria-label={a.title}>
                  <img src={a.image} alt="" loading="lazy" />
                </Reveal>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
