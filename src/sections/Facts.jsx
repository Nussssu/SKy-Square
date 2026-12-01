import { useEffect, useState } from 'react'
import { useInView, prefersReducedMotion } from '../hooks/useInView.js'
import { facts } from '../data/site.js'
import './Facts.css'

function Counter({ to, start }) {
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!start) return
    if (prefersReducedMotion()) {
      setN(to)
      return
    }
    let raf
    const t0 = performance.now()
    const dur = 1800
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur)
      const eased = 1 - Math.pow(1 - p, 4)
      setN(Math.round(to * eased))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [start, to])

  return n.toLocaleString('en-US')
}

export default function Facts() {
  const [ref, inView] = useInView({ threshold: 0.4 })
  return (
    <section className="facts" ref={ref} aria-label="Sky Square at a glance">
      <div className="container facts__grid">
        {facts.map((f, i) => (
          <div className={`facts__item ${inView ? 'is-in' : ''}`} key={f.label} style={{ '--d': `${i * 110}ms` }}>
            <div className="facts__value">
              <Counter to={f.value} start={inView} />
              <span className="facts__suffix">{f.suffix}</span>
              {f.unit && <span className="facts__unit">{f.unit}</span>}
            </div>
            <p className="facts__label">{f.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
