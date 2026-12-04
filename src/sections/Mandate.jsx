import { useEffect, useRef } from 'react'
import img from '../assets/images.js'
import { Arrow } from '../components/Icons.jsx'
import './Mandate.css'

/*
 * Mandate — a pinned scene that walks through the four values, one after
 * another, as the page scrolls: a square photo in a fine frame on the left,
 * the section title and the value's words on the right, and a row of tabs
 * along the bottom. No numbering.
 */

const VALUES = [
  {
    tab: 'Client first',
    title: 'Client first.',
    text: 'Everything we are is because of our guests. Every plan, every menu and every detail is shaped around how you want your day to feel, and every effort goes into serving you best.',
    photo: img.entrance,
  },
  {
    tab: 'Excellence',
    title: 'Excellence in every detail.',
    text: 'From the smallest touch to the grandest arrangement, we strive for excellence in every detail.',
    photo: img.heroCeiling,
  },
  {
    tab: 'Hospitality',
    title: 'Warm hospitality.',
    text: 'We create a welcoming environment where every guest feels valued, comfortable, and genuinely cared for.',
    photo: img.restaurant,
  },
  {
    tab: 'Memories',
    title: 'Memorable experiences.',
    text: 'We turn meaningful occasions into lasting memories, bringing people together in extraordinary ways.',
    photo: img.weddingDecor,
  },
]

const clamp = (x) => Math.min(1, Math.max(0, x))

// phones: no pinned scroll scene; arrows above and dots below step through the values
const isPhone = () => window.matchMedia('(max-width: 700px)').matches

export function Values() {
  const ref = useRef(null)

  useEffect(() => {
    const j = ref.current
    const stage = j.querySelector('.values__stage')
    const copy = j.querySelector('.values__copy')
    const h2 = copy.querySelector('h2')
    const p = copy.querySelector('.values__text')
    const photos = [...j.querySelectorAll('.values__photo')]
    const tabs = [...j.querySelectorAll('.values__tab')]
    const bar = j.querySelector('.values__bar')
    const prev = j.querySelector('.values__arrows .sl-arrow--prev')
    const next = j.querySelector('.values__arrows .sl-arrow:not(.sl-arrow--prev)')
    const dots = [...j.querySelectorAll('.values__dots .sl-dot')]
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let active = -1
    let pending = false

    const progress = () => clamp(-j.getBoundingClientRect().top / Math.max(1, j.offsetHeight - stage.offsetHeight))

    function render() {
      pending = false
      if (isPhone()) {
        show(active === -1 ? 0 : active)
        return
      }
      const pr = progress()
      const step = Math.min(VALUES.length - 1, Math.floor(pr * VALUES.length))
      bar.style.transform = `scaleX(${pr.toFixed(4)})`
      show(step)
    }

    function show(step) {
      if (step === active) return
      const first = active === -1
      active = step
      h2.textContent = VALUES[step].title
      p.textContent = VALUES[step].text
      photos.forEach((ph, i) => ph.classList.toggle('is-on', i === step))
      tabs.forEach((t, i) => {
        t.classList.toggle('is-on', i === step)
        t.setAttribute('aria-current', i === step ? 'step' : 'false')
      })
      dots.forEach((d, i) => d.classList.toggle('is-on', i === step))
      prev.disabled = step === 0
      next.disabled = step === VALUES.length - 1
      // the words rise in each time the value changes
      if (!first && !reduce && copy.animate) {
        copy.animate(
          [
            { opacity: 0, transform: 'translateY(22px)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 600, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
        )
      }
    }

    // a tab scrolls the page to the middle of its value
    const onTab = (e) => {
      const i = tabs.indexOf(e.currentTarget)
      const span = j.offsetHeight - stage.offsetHeight
      const top = j.getBoundingClientRect().top + window.scrollY + span * ((i + 0.5) / VALUES.length)
      window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' })
    }

    const update = () => {
      if (!pending) {
        pending = true
        requestAnimationFrame(render)
      }
    }
    const onPrev = () => show(Math.max(0, active - 1))
    const onNext = () => show(Math.min(VALUES.length - 1, active + 1))
    const onDot = (e) => show(dots.indexOf(e.currentTarget))
    prev.addEventListener('click', onPrev)
    next.addEventListener('click', onNext)
    dots.forEach((d) => d.addEventListener('click', onDot))
    tabs.forEach((t) => t.addEventListener('click', onTab))
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    render()
    return () => {
      prev.removeEventListener('click', onPrev)
      next.removeEventListener('click', onNext)
      dots.forEach((d) => d.removeEventListener('click', onDot))
      tabs.forEach((t) => t.removeEventListener('click', onTab))
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div className="values" ref={ref} aria-label="Our values">
      <div className="values__stage">
        <div className="values__inner">
          <div className="values__visual" aria-hidden="true">
            {VALUES.map((v, i) => (
              <img key={v.tab} className={`values__photo ${i === 0 ? 'is-on' : ''}`} src={v.photo} alt="" loading="lazy" />
            ))}
          </div>

          <div className="sl-arrows values__arrows">
            <button type="button" className="sl-arrow sl-arrow--prev" aria-label="Previous value" disabled>
              <Arrow />
            </button>
            <button type="button" className="sl-arrow" aria-label="Next value">
              <Arrow />
            </button>
          </div>

          <div className="values__copy" aria-live="polite">
            <p className="values__title">
              The promise behind <em>every celebration.</em>
            </p>
            <h2>{VALUES[0].title}</h2>
            <p className="values__text">{VALUES[0].text}</p>
          </div>
          <div className="sl-dots values__dots">
            {VALUES.map((v, i) => (
              <button type="button" key={v.tab} className={`sl-dot ${i === 0 ? 'is-on' : ''}`} aria-label={`Show ${v.tab}`} />
            ))}
          </div>
        </div>

        <nav className="values__tabs" aria-label="Our values">
          {VALUES.map((v, i) => (
            <button type="button" key={v.tab} className={`values__tab ${i === 0 ? 'is-on' : ''}`}>
              {v.tab}
            </button>
          ))}
          <span className="values__bar" aria-hidden="true" />
        </nav>
      </div>

      {/* for people who prefer less motion: the values, simply listed */}
      <div className="values__static">
        <p className="values__title">
          The promise behind <em>every celebration.</em>
        </p>
        {VALUES.map((v) => (
          <article key={v.tab}>
            <h2>{v.title}</h2>
            <p>{v.text}</p>
          </article>
        ))}
      </div>
    </div>
  )
}

export default function Mandate() {
  return (
    <section className="promise" id="promise" aria-label="Our values">
      <Values />
    </section>
  )
}
