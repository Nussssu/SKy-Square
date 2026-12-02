import Reveal from '../components/Reveal.jsx'
import { Arrow } from '../components/Icons.jsx'
import { principles } from '../data/site.js'
import img from '../assets/images.js'
import './Mandate.css'

/*
 * Mandate — two columns, like the reference: on the right one photograph that
 * stays in place; on the left our promise under a square emblem, then the values
 * rise up one after another as the page scrolls past the photo.
 */

export default function Mandate() {
  return (
    <section className="section promise" id="promise" aria-label="Our mandate">
      <div className="container promise__grid">
        <div className="promise__left">
          {/* the promise, set like a house emblem */}
          <div className="promise__block promise__block--lead">
            <Reveal className="promise__emblem">
              <svg viewBox="0 0 200 200" aria-hidden="true">
                <rect x="2" y="2" width="196" height="196" />
              </svg>
              <img src={img.logoMark} alt="" />
            </Reveal>

            <Reveal as="h2" className="promise__quote" delay={120}>
              To deliver memorable events and warm, professional hospitality to every guest.
            </Reveal>

            <Reveal delay={320}>
              <a href="/mission-and-values" className="promise__link">
                Mission &amp; values <Arrow width={15} height={15} />
              </a>
            </Reveal>
          </div>

          {/* the values, one after another */}
          {principles.map((p, i) => (
            <div className="promise__block" key={p.k}>
              <Reveal className="promise__value">
                <span className="promise__no">{String(i + 1).padStart(2, '0')}</span>
                <h3>{p.k}</h3>
                <p>{p.v}</p>
              </Reveal>
            </div>
          ))}
        </div>

        {/* the photo that stays in place */}
        <div className="promise__right">
          <div className="promise__photo">
            <img
              src={img.interiorTables}
              alt="Banquet tables laid with flowers under warm ceiling lights, ready for guests"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
