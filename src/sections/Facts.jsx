import { useInView } from '../hooks/useInView.js'
import { facts } from '../data/site.js'
import './Facts.css'

export default function Facts() {
  const [ref, inView] = useInView({ threshold: 0.4 })
  return (
    <section className="facts" ref={ref} aria-label="Sky Square at a glance">
      <div className="container facts__grid">
        {facts.map((f, i) => (
          <div className={`facts__item ${inView ? 'is-in' : ''}`} key={f.label} style={{ '--d': `${i * 110}ms` }}>
            <div className="facts__value">
              {f.value.toLocaleString('en-US')}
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
