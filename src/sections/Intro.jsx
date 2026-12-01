import Reveal, { Lines } from '../components/Reveal.jsx'
import { Arrow } from '../components/Icons.jsx'
import { useParallax } from '../hooks/useParallax.js'
import img from '../assets/images.js'
import './Intro.css'

export default function Intro() {
  const big = useParallax(0.08)
  const small = useParallax(-0.1)

  return (
    <section className="section intro" id="intro">
      <div className="container intro__grid">
        <div className="intro__head">
          <Reveal as="p" className="eyebrow">A grand space</Reveal>
          <Lines className="title intro__title" lines={[<>Space sets <em>the mood.</em></>]} />
        </div>

        <div className="intro__copy">
          <Reveal as="p" className="lede" delay={120}>
            Space defines the mood of the moment — so we created spaces that aim to enliven your occasions.
          </Reveal>
          <Reveal delay={320}>
            <a href="/overview" className="link">
              Our story <Arrow width={16} height={16} />
            </a>
          </Reveal>
        </div>

        <div className="intro__media">
          <Reveal variant="mask" className="intro__img intro__img--big">
            <div className="intro__parallax" ref={big}>
              <img className="media-img" src={img.interiorTables} alt="Banquet tables under warm ceiling lights beside tall windows" loading="lazy" />
            </div>
          </Reveal>
          <Reveal variant="mask" delay={200} className="intro__img intro__img--small">
            <div className="intro__parallax" ref={small}>
              <img className="media-img" src={img.weddingDecor} alt="Brass wedding décor glowing in front of night windows" loading="lazy" />
            </div>
          </Reveal>
          <Reveal as="p" variant="fade" delay={500} className="intro__caption">
            <span>Fig.</span> Evening set-up, Platinum Hall
          </Reveal>
        </div>
      </div>
    </section>
  )
}
