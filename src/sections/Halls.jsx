import { useEffect, useRef } from 'react'
import { Arrow } from '../components/Icons.jsx'
import Reveal, { Lines } from '../components/Reveal.jsx'
import { halls } from '../data/site.js'
import './Halls.css'

/*
 * Halls — one pinned scene per hall, walked through by scrolling.
 *
 * Each scene starts on white with the hall's name in very large letters, its photo
 * showing through them. The letters give way to the photo in a centred frame with
 * one line beneath it; the photo then grows to fill the screen, and the hall's
 * details reveal themselves over it, line by line, fixed in the middle of the
 * photo. Then the page scrolls on to the next hall, which does exactly the same.
 *
 * Driven straight from the (already smoothed) page scroll; each frame only touches
 * transform and opacity (the details' reveal is a CSS transition).
 */

const SHARED = ['Fully air-conditioned', 'CCTV 24/7', 'Parking for 100+ cars']

// scroll lengths within one scene, in screen heights
const SEG = { hold: 0.35, frame: 0.7, zoom: 0.9, detail: 1.2, end: 0.15 }
const TOTAL = SEG.hold + SEG.frame + SEG.zoom + SEG.detail + SEG.end

const REVEAL_SCALE = 7 // how far the letters grow while the photo opens up

const clamp01 = (v) => Math.min(1, Math.max(0, v))
const smooth = (t) => t * t * t * (t * (t * 6 - 15) + 10) // smootherstep

function HallScene({ hall }) {
  const ref = useRef(null)
  const stageRef = useRef(null)
  const maskRef = useRef(null)
  const imgRef = useRef(null)
  const shadeRef = useRef(null)
  const capLightRef = useRef(null)
  const detailRef = useRef(null)

  useEffect(() => {
    const el = ref.current
    const stage = stageRef.current
    const mask = maskRef.current
    const image = imgRef.current
    const shade = shadeRef.current
    const capLight = capLightRef.current
    const detail = detailRef.current
    let raf = 0

    const render = () => {
      raf = 0
      const s = Math.min(TOTAL, Math.max(0, -el.getBoundingClientRect().top) / window.innerHeight)
      const a = smooth(clamp01((s - SEG.hold) / (SEG.frame + SEG.zoom))) // letters open up the photo
      const d = clamp01((s - SEG.hold - SEG.frame - SEG.zoom) / SEG.detail) // details on show

      // the photo never moves: the white sheet with the letters cut out of it grows
      // out from the letters and melts away, so each part of the photo opens up from
      // exactly where it already showed through them
      mask.style.transform = `scale(${Math.pow(REVEAL_SCALE, a).toFixed(4)})`
      mask.style.opacity = (1 - clamp01((a - 0.4) / 0.5)).toFixed(3)
      mask.style.visibility = a >= 0.999 ? 'hidden' : 'visible'
      // the navbar goes clear once the photo fills the screen (glass over the white letters)
      const onImage = a > 0.55 ? '1' : '0'
      if (stage.dataset.navImage !== onImage) stage.dataset.navImage = onImage

      // the line at the bottom arrives once the photo is open
      capLight.style.opacity = (clamp01((a - 0.6) / 0.4) * (1 - clamp01(d * 6))).toFixed(3)

      // the details stay fixed over the photo and reveal themselves line by line
      shade.style.opacity = (0.68 * clamp01(d * 5)).toFixed(3)
      detail.classList.toggle('is-in', d > 0.04)
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(render)
    }
    const onResize = onScroll

    render()
    if (!image.complete) image.addEventListener('load', onResize, { once: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <div ref={ref} className="hall-scene" style={{ '--total': TOTAL }}>
      <div className="hall-scene__stage" ref={stageRef}>
        {/* the photo, still and full-screen the whole time */}
        <div className="hall-scene__big">
          <img ref={imgRef} src={hall.image} alt={hall.alt} />
          <div className="hall-scene__shade" ref={shadeRef} aria-hidden="true" />
          <p className="hall-scene__cap hall-scene__cap--light" ref={capLightRef}>
            {hall.text}
          </p>
        </div>

        {/* a white sheet with the name cut out of it: the photo shows through the letters */}
        <div className="hall-scene__mask" ref={maskRef}>
          <h2 className="hall-scene__title">
            <span>{hall.name}</span>
            <em>{hall.sub}</em>
          </h2>
        </div>

        <div className="hall-scene__detail" ref={detailRef}>
          <h3 className="hall-scene__name" style={{ '--i': 0 }}>
            <span>
              {hall.name} <em>{hall.sub}</em>
            </span>
          </h3>
          <p className="hall-scene__text" style={{ '--i': 1 }}>
            {hall.text}
          </p>
          <dl className="hall-scene__specs">
            {hall.specs.map(([k, v], i) => (
              <div key={k} style={{ '--i': 2 + i }}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <ul className="hall-scene__shared" style={{ '--i': 2 + hall.specs.length }}>
            {SHARED.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <a href={hall.href} className="hall-scene__link" style={{ '--i': 3 + hall.specs.length }}>
            Discover {hall.name} <Arrow width={16} height={16} />
          </a>
        </div>
      </div>
    </div>
  )
}

export default function Halls() {
  return (
    <section className="halls" id="halls" aria-label="Our halls">
      <header className="container halls__head">
        <Lines className="title halls__heading" lines={['Two grand halls,', <><em>endless</em> celebrations.</>]} />
      </header>
      {halls.map((h) => (
        <HallScene key={h.id} hall={h} />
      ))}
    </section>
  )
}
