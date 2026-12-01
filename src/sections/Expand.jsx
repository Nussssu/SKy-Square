import { useEffect, useRef } from 'react'
import { Arrow } from '../components/Icons.jsx'
import photo from '../assets/img/hero-banquet.webp'
import './Expand.css'

/*
 * Expand — the small photo of the section above grows until it fills the screen,
 * then holds there while new words arrive.
 *
 * The growth is a fixed "flyer" interpolated between the photo's live rectangle
 * and the full screen. It follows the page scroll exactly (the page itself is
 * smoothed), so it never lags or overshoots; it hands over to this section's pinned photo the moment it arrives.
 *
 * The photo here is the full-resolution version of the small photo above.
 * Copy: the current site's Wedding page ("The Venue of Choice").
 */

const SOURCE = '.intro__img--small'
const FOLLOW = 1 // follows the (already smoothed) page scroll exactly — no lag of its own

const clamp01 = (v) => Math.min(1, Math.max(0, v))
const lerp = (a, b, t) => a + (b - a) * t
// soft start, long gentle settle (quintic in-out)
const ease = (t) => (t < 0.5 ? 16 * t ** 5 : 1 - Math.pow(-2 * t + 2, 5) / 2)

export default function Expand() {
  const ref = useRef(null)
  const stageImgRef = useRef(null)
  const flyRef = useRef(null)
  const flyInnerRef = useRef(null)

  useEffect(() => {
    const el = ref.current
    const stageImg = stageImgRef.current
    const fly = flyRef.current
    const flyInner = flyInnerRef.current
    let raf = 0
    let src = null
    let srcInner = null
    let flying = false
    let target = 0 // progress the scroll asks for
    let shown = 0 // progress on screen, easing towards target
    let k = 0 // progress through the pinned screen
    let from = null // the photo's on-screen rectangle when the growth begins

    const park = () => {
      if (!flying) return
      flying = false
      fly.style.visibility = 'hidden'
      stageImg.style.visibility = ''
      if (src) src.style.opacity = ''
    }

    // where the scroll is: how far the photo should have grown
    const measure = () => {
      const vh = window.innerHeight
      const y = window.scrollY
      const top = el.getBoundingClientRect().top + y
      const span = el.offsetHeight - vh
      k = span > 0 ? clamp01((y - top) / span) : 0

      if (!src || !src.isConnected) {
        src = document.querySelector(SOURCE)
        srcInner = src && src.querySelector('.intro__parallax')
      }
      if (!src) return (target = 0)

      // start only once the photo is fully on screen and has been seen for a moment,
      // and keep growing a little way into the pinned screen, so the move is long and calm
      const sr = src.getBoundingClientRect()
      const start = sr.top + y + sr.height - vh * 0.82
      const end = top + vh * 0.35
      // the photo grows from where it sat on screen when the move began, not from where
      // the page has since carried it — so it never drifts away before it grows
      from = { left: sr.left, top: sr.top + y - start, width: sr.width, height: sr.height }
      target = end > start + 40 ? clamp01((y - start) / (end - start)) : 0
    }

    const render = () => {
      el.classList.toggle('is-told', k > 0.02 && shown >= 0.999)
      if (!src || shown <= 0.0005 || shown >= 0.9995) return park()

      const vw = window.innerWidth
      const vh = window.innerHeight
      const r = from || src.getBoundingClientRect()
      const e = ease(shown)
      if (!flying) {
        flying = true
        fly.style.visibility = 'visible'
        stageImg.style.visibility = 'hidden'
        src.style.opacity = '0'
      }
      fly.style.width = `${lerp(r.width, vw, e)}px`
      fly.style.height = `${lerp(r.height, vh, e)}px`
      fly.style.transform = `translate3d(${lerp(r.left, 0, e)}px, ${lerp(r.top, 0, e)}px, 0)`
      // soft corners and a quiet shadow while it travels, both gone as it fills the screen
      const lift = Math.sin(Math.PI * e)
      fly.style.borderRadius = `${14 * (1 - e)}px`
      fly.style.boxShadow = `0 ${40 * lift}px ${90 * lift}px -${30 * lift}px rgba(7, 28, 17, ${(0.3 * lift).toFixed(3)})`

      // the source photo sits in a taller parallax layer; ease that out as it grows
      const m = /translate3d\(0px?, (-?[\d.]+)px/.exec((srcInner && srcInner.style.transform) || '')
      const ty = m ? parseFloat(m[1]) : 0
      const over = 12 * (1 - e)
      flyInner.style.top = `${-over}%`
      flyInner.style.bottom = `${-over}%`
      flyInner.style.transform = `translate3d(0, ${ty * (1 - e)}px, 0)`
    }

    const tick = () => {
      raf = 0
      measure()
      const d = target - shown
      shown = Math.abs(d) < 0.0008 ? target : shown + d * FOLLOW
      render()
      if (shown !== target) raf = requestAnimationFrame(tick)
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }

    measure()
    shown = target
    render()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      park()
    }
  }, [])

  return (
    <section ref={ref} className="expand" aria-label="The venue of choice">
      <div className="expand__stage">
        <img
          ref={stageImgRef}
          className="expand__img"
          src={photo}
          alt="Brass pitchers and a glowing crystal tree on a buffet set-up"
          loading="lazy"
        />
        <div className="expand__veil" aria-hidden="true" />

        <div className="container expand__copy">
          <p className="eyebrow eyebrow--light">The Venue of Choice</p>
          <h2 className="expand__title">
            Where every occasion
            <br />
            becomes <em>memorable.</em>
          </h2>
          <p className="expand__text">
            Sky Square Convention Hall is a graceful place for Wedding, Reception and Holud night. This venue is totally
            customizable and equipped with modern amenities for making your ceremony impressive and memorable.
          </p>
          <a href="#halls" className="btn btn--brass">
            Explore the halls <Arrow />
          </a>
        </div>
      </div>

      {/* the growing photo */}
      <div className="expand__flyer" ref={flyRef} aria-hidden="true">
        <div className="expand__fly-inner" ref={flyInnerRef}>
          <img src={photo} alt="" />
        </div>
      </div>
    </section>
  )
}
