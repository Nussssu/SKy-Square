import { useEffect, useRef, useState } from 'react'
import Reveal from '../components/Reveal.jsx'
import { Arrow, ArrowUpRight } from '../components/Icons.jsx'
import { occasions } from '../data/site.js'
import img from '../assets/images.js'
import './Occasions.css'

/*
 * Occasions — a heading, then a band with a row of occasions (title
 * and arrow, a photo, a line of words) that the page scroll carries sideways while the white stage stays pinned.
 *
 * Every line of copy comes from the current site (event, hall, catering pages).
 */
const STORY = [
  {
    small: 'Weddings &',
    big: 'Receptions',
    halls: 'Premium · Platinum',
    badge: ['1,000+', 'guests'],
    text: 'From large galas to small banquets, Sky Square Convention Hall welcomes your special events with care and professionalism.',
    label: 'Atmosphere and Decor',
    sides: [img.weddingDecor, img.banquetLights],
  },
  {
    small: 'Holud',
    big: 'Nights',
    halls: 'Premium · Platinum',
    badge: ['In-house', 'catering'],
    text: 'Sky Square Convention Hall is a graceful place for Wedding, Reception and Holud night.',
    label: 'The Venue of Choice',
    sides: [img.catering, img.weddingCandle],
  },
  {
    small: 'Corporate &',
    big: 'AGM',
    halls: 'Premium · Platinum',
    badge: ['700+', 'seats'],
    text: 'Combining contemporary design, spacious arrangements, and premium hospitality, Premium Hall provides the perfect setting for both corporate and social events.',
    label: 'Hall 1 · Premium',
    sides: [img.hallPlatinum, img.interiorTables],
  },
  {
    small: 'Fairs &',
    big: 'Exhibitions',
    halls: 'Up to 16,000 sq ft',
    badge: ['16,000', 'sq ft'],
    text: 'Our halls are well suited for fairs, expos and exhibitions. Talk to us and we will help you arrange the layout, stalls and logistics that suit you.',
    label: 'Fair & Exhibitions',
    sides: [img.aerial, img.entrance],
  },
  {
    small: 'Birthdays &',
    big: 'Celebrations',
    halls: 'Premium · Platinum',
    badge: ['100+', 'parking'],
    text: 'Our catering team serves food and beverages for all kinds of functions, including corporate events, weddings and birthdays.',
    label: 'Sky Square Catering',
    sides: [img.restaurant, img.banquetLights],
  },
]

/* the heading as one long line, repeated, with an occasion's photo between phrases */
const PHRASES = [
  { text: 'Made for the days', accent: false },
  { text: "you'll remember.", accent: true },
]
// one run of the line, then the same run again, so the endless glide loops seamlessly
const RUN = Array.from({ length: 3 }, (_, r) =>
  PHRASES.map((p, k) => ({ ...p, img: occasions[(r * 2 + k) % occasions.length].image })),
).flat()
const MARQUEE = [...RUN, ...RUN]

// the cards in the row: the birthday card sits in the middle (where Corporate
// was) and Corporate moves to the end
const ORDER = [0, 1, 4, 3, 2]
const CARDS = ORDER.map((i) => ({ ...occasions[i], text: STORY[i].text }))

// phones: the cards are a slider, one card at a time, moved by the arrows
const isPhone = () => window.matchMedia('(max-width: 700px)').matches

// the row's offset that brings card i to the left edge, where the first card sits
const slideTransform = (row, i) => {
  const cards = row.children
  if (!cards[i]) return ''
  return `translate3d(${-(cards[i].offsetLeft - cards[0].offsetLeft)}px, 0, 0)`
}

export default function Occasions() {
  const marqRef = useRef(null)
  const trackRef = useRef(null)

  // the heading line glides towards the left all the time (a CSS animation); as the
  // page scrolls, its photos turn gently one way and the other (transform only)
  useEffect(() => {
    const marq = marqRef.current
    const track = trackRef.current
    const pics = [...track.querySelectorAll('.occasions__pic')]
    let raf = 0
    const render = () => {
      raf = 0
      const r = marq.getBoundingClientRect()
      const vh = window.innerHeight
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)))
      pics.forEach((el, i) => {
        const turn = (i % 2 ? -1 : 1) * (6 - 12 * p)
        el.style.transform = `rotate(${turn.toFixed(2)}deg)`
      })
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(render)
    }
    render()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const bandRef = useRef(null)
  const rowRef = useRef(null)
  const [slide, setSlide] = useState(0)
  const slideRef = useRef(0)
  slideRef.current = slide

  // the row follows the page scroll: scrolling down carries it right to left,
  // scrolling back up carries it left to right (transform only, so it stays smooth)
  useEffect(() => {
    const band = bandRef.current
    const row = rowRef.current
    let raf = 0
    let shift = 0

    // the band is as tall as one screen plus the row's sideways travel plus a
    // pause, and its white stage stays pinned while the row crosses it; once the
    // last card is in, the row rests for a while before the page moves on
    let hold = 0
    const measure = () => {
      // phones: no pinned stage and no scroll-driven row; the arrows move it
      if (isPhone()) {
        shift = 0
        band.style.height = ''
        return
      }
      shift = Math.max(0, row.scrollWidth - band.clientWidth)
      hold = Math.round(window.innerHeight * 0.6)
      band.style.height = `${window.innerHeight + shift + hold}px`
    }
    const render = () => {
      raf = 0
      if (isPhone()) {
        row.style.transform = slideTransform(row, slideRef.current)
        return
      }
      const r = band.getBoundingClientRect()
      const p = shift > 0 ? Math.min(1, Math.max(0, -r.top / shift)) : 0
      row.style.transform = `translate3d(${(-shift * p).toFixed(1)}px, 0, 0)`
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(render)
    }
    const onResize = () => {
      measure()
      onScroll()
    }

    measure()
    render()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    window.addEventListener('load', onResize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('load', onResize)
    }
  }, [])

  // phones: slide the row to the chosen card
  useEffect(() => {
    const row = rowRef.current
    if (isPhone()) row.style.transform = slideTransform(row, slide)
  }, [slide])

  const last = CARDS.length - 1

  return (
    <section className="section occasions" id="occasions">
      {/* ───── The heading: one long line with photos, moved by the scroll ───── */}
      <h2 className="occasions__marquee" ref={marqRef} aria-label="Made for the days you'll remember.">
        <span className="occasions__track" ref={trackRef} aria-hidden="true">
          {MARQUEE.map((m, i) => (
            <span className="occasions__piece" key={i}>
              <span className={m.accent ? 'is-accent' : ''}>{m.text}</span>
              <span className="occasions__pic">
                <img src={m.img} alt="" loading="lazy" />
              </span>
            </span>
          ))}
        </span>
      </h2>

      {/* ───── The band: a pinned white stage the row crosses ───── */}
      <div className="band" ref={bandRef}>
        <div className="band__inner">
          <div className="container band__bar">
            <p className="band__label">All occasions</p>
            <div className="sl-arrows band__arrows">
              <button
                type="button"
                className="sl-arrow sl-arrow--prev"
                aria-label="Previous occasion"
                disabled={slide === 0}
                onClick={() => setSlide((s) => Math.max(0, s - 1))}
              >
                <Arrow />
              </button>
              <button
                type="button"
                className="sl-arrow"
                aria-label="Next occasion"
                disabled={slide === last}
                onClick={() => setSlide((s) => Math.min(last, s + 1))}
              >
                <Arrow />
              </button>
            </div>
          </div>

          <ul className="band__row" ref={rowRef}>
            {CARDS.map((oc, i) => (
              <Reveal as="li" key={oc.title} delay={i * 90} className="card">
                <a className="card__link" href={oc.href}>
                  <div className="card__head">
                    <h4 className="card__title">{oc.title}</h4>
                    <span className="card__go" aria-hidden="true">
                      <ArrowUpRight width={26} height={26} />
                    </span>
                  </div>
                  <div className="card__media">
                    <img src={oc.image} alt="" loading="lazy" />
                  </div>
                  <p className="card__text">{oc.text}</p>
                </a>
              </Reveal>
            ))}
          </ul>

          <div className="sl-dots band__dots">
            {CARDS.map((oc, i) => (
              <button
                type="button"
                key={oc.title}
                className={`sl-dot ${i === slide ? 'is-on' : ''}`}
                aria-label={`Show ${oc.title}`}
                onClick={() => setSlide(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
