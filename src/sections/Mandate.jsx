import Reveal, { Lines } from '../components/Reveal.jsx'
import { Arrow } from '../components/Icons.jsx'
import { useParallax } from '../hooks/useParallax.js'
import { principles } from '../data/site.js'
import img from '../assets/images.js'
import './Mandate.css'

export default function Mandate() {
  const mark = useParallax(0.18)

  return (
    <section className="section promise" id="promise">
      <div className="promise__mark-wrap" aria-hidden="true">
        <img ref={mark} className="promise__mark" src={img.logoMark} alt="" />
      </div>

      <div className="container promise__inner">
        <Reveal as="p" className="eyebrow eyebrow--light">Our mandate</Reveal>

        <Lines
          as="blockquote"
          className="promise__quote"
          step={100}
          lines={[
            'To deliver memorable events',
            <>and <em>warm, professional</em></>,
            'hospitality to every guest.',
          ]}
        />

        <div className="promise__row">
          <Reveal as="p" className="promise__vision" delay={100}>
            <span>Our vision</span>
            To be one of Asia&apos;s top-performing convention centres.
          </Reveal>
          <Reveal delay={200}>
            <a href="/mission-and-values" className="btn btn--ghost">
              Mission &amp; values <Arrow />
            </a>
          </Reveal>
        </div>

        <ol className="promise__grid">
          {principles.map((p, i) => (
            <Reveal as="li" key={p.k} delay={i * 110}>
              <span className="promise__no">{String(i + 1).padStart(2, '0')}</span>
              <h3>{p.k}</h3>
              <p>{p.v}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
