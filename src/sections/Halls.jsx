import Reveal, { Lines } from '../components/Reveal.jsx'
import { Arrow } from '../components/Icons.jsx'
import { halls } from '../data/site.js'
import './Halls.css'

export default function Halls() {
  return (
    <section className="section halls" id="halls">
      <div className="container">
        <header className="halls__header">
          <div>
            <Reveal as="p" className="eyebrow">The halls</Reveal>
            <Lines className="title halls__title" lines={['Two halls,', <><em>one</em> standard.</>]} />
          </div>
          <Reveal as="p" className="lede" delay={150}>
            Fully air-conditioned, beautifully lit and flexible enough for a wedding on Friday and a product launch on
            Monday.
          </Reveal>
        </header>

        <div className="halls__list">
          {halls.map((h, i) => (
            <article className={`hall ${i % 2 ? 'hall--flip' : ''}`} key={h.id}>
              <a href={h.href} className="hall__media" aria-label={`View ${h.name} Hall`}>
                <Reveal variant="mask" className="hall__frame">
                  <img className="media-img" src={h.image} alt={h.alt} loading="lazy" />
                </Reveal>
                <span className="hall__badge">
                  View hall <Arrow width={14} height={14} />
                </span>
              </a>

              <div className="hall__body">
                <Reveal as="p" className="hall__index">{h.index}</Reveal>
                <Reveal as="h3" className="hall__name" delay={80}>
                  {h.name} <em>{h.sub}</em>
                </Reveal>
                <Reveal as="p" className="hall__text" delay={160}>
                  {h.text}
                </Reveal>
                <Reveal as="dl" className="hall__specs" delay={240}>
                  {h.specs.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </Reveal>
                <Reveal delay={320}>
                  <a href={h.href} className="link">
                    Discover {h.name} <Arrow width={16} height={16} />
                  </a>
                </Reveal>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
