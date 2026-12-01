import { useState } from 'react'
import Reveal, { Lines } from '../components/Reveal.jsx'
import { Arrow } from '../components/Icons.jsx'
import { occasions } from '../data/site.js'
import './Occasions.css'

/*
 * Occasions — a row of widget cards. Each photo is cut into a circle that sits
 * on the card's top edge. The selected card turns logo-green, grows, and opens
 * up its details; the others wait in a pale green. Click, hover, arrows or the
 * keyboard move the selection.
 */

// what each occasion is held in — from the current site's hall and event pages
const DETAILS = [
  [['Halls', 'Premium · Platinum'], ['Guests', '700+ to 1,000+'], ['Catering', 'In-house']],
  [['Halls', 'Premium · Platinum'], ['Setting', 'Holud night'], ['Catering', 'In-house']],
  [['Halls', 'Premium · Platinum'], ['For', 'AGMs, seminars, launches'], ['Parking', '100+ spaces']],
  [['Space', 'Up to 16,000 sq ft'], ['For', 'Fairs, expos, stalls'], ['Security', '24/7 CCTV']],
  [['Halls', 'Premium · Platinum'], ['Size', 'Intimate or grand'], ['Catering', 'In-house']],
]

export default function Occasions() {
  const [active, setActive] = useState(0)
  const count = occasions.length
  const go = (d) => setActive((a) => (a + d + count) % count)

  return (
    <section className="section occasions" id="occasions">
      <div className="container">
        <div className="occasions__head">
          <div>
            <Reveal as="p" className="eyebrow">Occasions</Reveal>
            <Lines className="title occasions__title" lines={['Made for the days', <>you&apos;ll <em>remember.</em></>]} />
          </div>
          <Reveal className="occasions__nav" delay={150}>
            <span className="occasions__count">
              <strong>{String(active + 1).padStart(2, '0')}</strong> / {String(count).padStart(2, '0')}
            </span>
            <button className="occasions__btn" onClick={() => go(-1)} aria-label="Previous occasion">
              <Arrow style={{ transform: 'rotate(180deg)' }} />
            </button>
            <button className="occasions__btn" onClick={() => go(1)} aria-label="Next occasion">
              <Arrow />
            </button>
          </Reveal>
        </div>

        <ul
          className="occasions__row"
          onScroll={(e) => {
            // on phones the row is swiped: the card nearest the middle becomes the selected one
            const row = e.currentTarget
            if (row.scrollWidth <= row.clientWidth) return
            const mid = row.scrollLeft + row.clientWidth / 2
            let best = 0
            let dist = Infinity
            ;[...row.children].forEach((li, i) => {
              const d = Math.abs(li.offsetLeft + li.offsetWidth / 2 - mid)
              if (d < dist) {
                dist = d
                best = i
              }
            })
            if (best !== active) setActive(best)
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') go(1)
            if (e.key === 'ArrowLeft') go(-1)
          }}
        >
          {occasions.map((o, i) => {
            const on = i === active
            return (
              <Reveal as="li" key={o.title} delay={i * 90} className={`occ ${on ? 'is-on' : ''}`}>
                <div
                  className="occ__card"
                  role="button"
                  tabIndex={0}
                  aria-pressed={on}
                  aria-label={o.title}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                >
                  <div className="occ__pattern" aria-hidden="true" />

                  <div className="occ__plate">
                    <img src={o.image} alt="" loading="lazy" />
                  </div>

                  <span className="occ__no">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="occ__title">{o.title}</h3>
                  <p className="occ__note">{o.note}</p>

                  <dl className="occ__details">
                    {DETAILS[i].map(([k, v]) => (
                      <div key={k}>
                        <dt>{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>

                  <a href={o.href} className="occ__cta" tabIndex={on ? 0 : -1}>
                    Plan this event <Arrow width={14} height={14} />
                  </a>
                </div>
              </Reveal>
            )
          })}
        </ul>

        <div className="occasions__dots" aria-hidden="true">
          {occasions.map((o, i) => (
            <span key={o.title} className={i === active ? 'is-on' : ''} />
          ))}
        </div>
      </div>
    </section>
  )
}
