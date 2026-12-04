import { useEffect, useState } from 'react'
import img from '../assets/images.js'
import './Preloader.css'

/*
 * Preloader, logo mark only: the mark shows as a faint outline while a thin
 * square frame draws itself around it, then fills with green from the bottom
 * like rising liquid as the page loads. When the page is ready the mark fills
 * to the top, a light sweeps across it, it swells softly and fades, and the
 * white sheet lifts away with a green curtain trailing just behind.
 */

const MIN_MS = 2400 // let the intro play through at least once
const EXIT_MS = 2000 // matches the exit timeline in Preloader.css
const ENTER_MS = 1000 // the other pages' rise-in, as in Preloader.css

// the full preloader plays only on the home page (the hero); every other page
// simply rises into place
const onHome = () =>
  typeof window === 'undefined' || (window.location.pathname.replace(/\/+$/, '') || '/') === '/'

// …and on the home page only the first time in a visit, or when the page is
// reloaded; coming back to the home page from another page just rises in, like
// the rest (so phones, which often reload a page they return to, behave the
// same as desktop)
const INTRO_KEY = 'ss-intro-played'
const introDue = (() => {
  if (typeof window === 'undefined' || !onHome()) return false
  try {
    const nav = performance.getEntriesByType('navigation')[0]
    if (nav && nav.type === 'reload') return true
    return !sessionStorage.getItem(INTRO_KEY)
  } catch {
    return true
  }
})()
if (introDue) {
  try {
    sessionStorage.setItem(INTRO_KEY, '1')
  } catch {
    /* storage blocked: the intro simply plays */
  }
}

export default function Preloader() {
  const reduced =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const home = introDue
  const [phase, setPhase] = useState(reduced || !home ? 'done' : 'in') // in → out → done

  // other pages: the content comes up a little as it fades in
  useEffect(() => {
    if (home || reduced) return undefined
    const html = document.documentElement
    html.classList.add('page-enter')
    const t = setTimeout(() => html.classList.remove('page-enter'), ENTER_MS + 100)
    return () => {
      clearTimeout(t)
      html.classList.remove('page-enter')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (phase === 'done') return undefined
    const html = document.documentElement
    html.classList.add('is-loading')

    let exitTimer = 0
    const loaded = new Promise((resolve) => {
      if (document.readyState === 'complete') resolve()
      else window.addEventListener('load', resolve, { once: true })
    })
    const minTime = new Promise((resolve) => setTimeout(resolve, MIN_MS))
    // never hold the page hostage to a slow image
    const cap = new Promise((resolve) => setTimeout(resolve, 7000))

    let live = true
    Promise.race([Promise.all([loaded, minTime]), cap]).then(() => {
      if (!live) return
      setPhase('out')
      exitTimer = setTimeout(() => {
        if (!live) return
        html.classList.remove('is-loading')
        setPhase('done')
      }, EXIT_MS)
    })

    return () => {
      live = false
      clearTimeout(exitTimer)
      html.classList.remove('is-loading')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (phase === 'done') return null

  return (
    <div className={`preloader ${phase === 'out' ? 'is-out' : ''}`} aria-hidden="true">
      <div className="preloader__curtain" />
      <div className="preloader__sheet">
        <div className="preloader__stage">
          <div className="preloader__glow" />

          {/* a thin square frame that draws itself around the mark */}
          <svg className="preloader__frame" viewBox="0 0 100 100" preserveAspectRatio="none">
            <rect x="0.5" y="0.5" width="99" height="99" pathLength="100" />
          </svg>
          <span className="preloader__corner preloader__corner--tl" />
          <span className="preloader__corner preloader__corner--tr" />
          <span className="preloader__corner preloader__corner--bl" />
          <span className="preloader__corner preloader__corner--br" />

          {/* the mark itself: everything inside is cut to the logo's shape */}
          <div className="preloader__mark" style={{ '--logo': `url(${img.logoMark})` }}>
            <div className="preloader__ghost" />
            <div className="preloader__level">
              <svg className="preloader__wave" viewBox="0 0 200 10" preserveAspectRatio="none">
                <path d="M0 5 Q 12.5 0 25 5 T 50 5 T 75 5 T 100 5 T 125 5 T 150 5 T 175 5 T 200 5 V 10 H 0 Z" />
              </svg>
            </div>
            <div className="preloader__shine" />
          </div>
        </div>
      </div>
    </div>
  )
}
