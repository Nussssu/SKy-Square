import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import heroGallery from '../assets/img/hero-gallery.webp'
import heroPlatinum from '../assets/img/hero-platinum.webp'
import img from '../assets/images.js'
import './Hero.css'

/*
 * Hero: a loader opens first. "SKY" and "SQUARE" rise out of their masks, a
 * small square window opens between them and flicks through the venue, then
 * the window grows to fill the screen and becomes the hero photograph. The
 * headline then fades up word by word. The photographs slide one after
 * another, and each brings its own line and headline with it.
 */

const SLIDES = [
  {
    src: heroGallery,
    alt: 'The grand hall at Sky Square, dressed for an evening',
    eyebrow: 'Discover a grand convention hall in the heart of Uttara',
    title: [['Where', 'Every', 'Celebration'], ['Finds', 'Its', 'Stage']],
  },
  {
    src: heroPlatinum,
    alt: 'Platinum Hall laid out for a celebration',
    eyebrow: 'Hall 2 · Platinum',
    title: [['Grand', 'Spaces', 'for'], ['Grand', 'Occasions']],
  },
  {
    src: img.hallPremium,
    alt: 'Premium Hall ready for guests',
    eyebrow: 'Hall 1 · Premium Duplex',
    title: [['Elegance', 'for', 'Every'], ['Gathering']],
  },
  {
    src: img.exteriorNight,
    alt: 'Sky Square Convention Hall at night',
    eyebrow: 'Grand opening · 16 December 2026',
    title: [['Your', 'Next', 'Celebration'], ['Starts', 'Here']],
  },
]

/* the photos shown inside the small window before it opens */
const PEEK = [img.interiorTables, img.entrance]

const LOADER_MS = 3600

export default function Hero() {
  const [active, setActive] = useState(0)
  const [prev, setPrev] = useState(-1) // the slide moving out
  const first = prev < 0 && active === 0 // the first headline, straight after the loader
  const [dir, setDir] = useState(1) // 1: moving to the left (next), -1: to the right (previous)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setLoading(false)
      return undefined
    }
    document.documentElement.classList.add('is-loading')
    const done = window.setTimeout(() => {
      setLoading(false)
      document.documentElement.classList.remove('is-loading')
    }, LOADER_MS)
    return () => {
      window.clearTimeout(done)
      document.documentElement.classList.remove('is-loading')
    }
  }, [])

  // the window is off the screen's centre by half the difference of the two
  // words' widths; the loader slides it back by that much as it grows
  const rowRef = useRef(null)
  useLayoutEffect(() => {
    const row = rowRef.current
    if (!row) return undefined
    const set = () => {
      const [a, b] = row.querySelectorAll('.loader__word span')
      row.style.setProperty('--shift', `${(b.offsetWidth - a.offsetWidth) / 2}px`)
    }
    set()
    let live = true
    document.fonts?.ready.then(() => live && rowRef.current && set())
    return () => {
      live = false
    }
  }, [loading])

  // the photographs slide: the new one comes in from one side while the current
  // one moves out the other side. The waiting slides are first moved to the side
  // the new one enters from (without animating), then the move starts.
  const moveRef = useRef(0)
  const go = (step) => {
    const d = step > 0 ? 1 : -1
    setDir(d)
    setPrev(-1) // the slide that left last time waits off screen too
    cancelAnimationFrame(moveRef.current)
    moveRef.current = requestAnimationFrame(() => {
      moveRef.current = requestAnimationFrame(() => {
        setActive((a) => {
          setPrev(a)
          return (a + d + SLIDES.length) % SLIDES.length
        })
      })
    })
  }
  useEffect(() => () => cancelAnimationFrame(moveRef.current), [])

  const slideClass = (i) => {
    if (i === active) return 'is-active'
    if (i === prev) return dir > 0 ? 'is-out-left' : 'is-out-right'
    return dir > 0 ? 'is-wait-right' : 'is-wait-left'
  }

  // the photographs change on their own, one after another; the wait starts
  // again whenever the slide changes (also after an arrow click)
  useEffect(() => {
    if (loading) return undefined
    const next = window.setTimeout(() => go(1), 5500)
    return () => window.clearTimeout(next)
  }, [active, loading])

  return (
    <>
      <section className={`hero ${loading ? '' : 'is-in'}`} aria-label="Introduction">
        <div className="hero__slides">
          {SLIDES.map((s, i) => (
            <div
              key={s.src}
              className={`hero__slide ${slideClass(i)}`}
              role="img"
              aria-label={s.alt}
              aria-hidden={active !== i}
              style={{ backgroundImage: `var(--hero-shade), url(${s.src})` }}
            />
          ))}
        </div>

        <div className="hero__content">
          <div className="hero__inner">
            {/* each photograph's words: the new ones rise in as the old ones lift away */}
            <div className="hero__stack hero__stack--eyebrow">
              {[prev, active].map((i, n) =>
                i < 0 || (n === 0 && i === active) ? null : (
                  <p key={i} className={`hero__eyebrow ${n === 0 ? 'is-leaving' : ''}`} aria-hidden={n === 0}>
                    {SLIDES[i].eyebrow}
                  </p>
                ),
              )}
            </div>

            <div className="hero__row">
              <div className="hero__stack">
                {[prev, active].map((i, n) => {
                  if (i < 0 || (n === 0 && i === active)) return null
                  let w = 0 // running word index for the stagger
                  return (
                    <h1
                      key={i}
                      className={`hero__title ${n === 0 ? 'is-leaving' : ''} ${first ? 'is-first' : ''}`}
                      aria-hidden={n === 0}
                    >
                      {SLIDES[i].title.map((line, li) => (
                        <span className="hero__line" key={li}>
                          {line.map((word, wi) => (
                            <span className="hero__word" key={wi} style={{ '--i': w++ }}>
                              {word}
                            </span>
                          ))}
                        </span>
                      ))}
                    </h1>
                  )
                })}
              </div>

              <div className="hero__arrows hero-fade">
                <button type="button" aria-label="Previous photograph" onClick={() => go(-1)}>
                  <svg viewBox="0 0 18 18" aria-hidden="true"><path d="M11 4 6 9l5 5" /></svg>
                </button>
                <button type="button" aria-label="Next photograph" onClick={() => go(1)}>
                  <svg viewBox="0 0 18 18" aria-hidden="true"><path d="m7 4 5 5-5 5" /></svg>
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {loading &&
        createPortal(
          <div className="loader" aria-hidden="true">
            <div className="loader__row" ref={rowRef}>
              <div className="loader__word loader__word--start">
                <span>Sky</span>
              </div>
              <div className="loader__box">
                <div className="loader__grow">
                  <div className="loader__cover" style={{ backgroundImage: `var(--hero-shade), url(${SLIDES[0].src})` }} />
                  {PEEK.map((p, i) => (
                    <div className={`loader__peek loader__peek--${i}`} key={p} style={{ backgroundImage: `url(${p})` }} />
                  ))}
                </div>
              </div>
              <div className="loader__word loader__word--end">
                <span>Square</span>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  )
}
