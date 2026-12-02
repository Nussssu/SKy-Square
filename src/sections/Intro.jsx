import Reveal from '../components/Reveal.jsx'
import img from '../assets/images.js'
import './Intro.css'

/*
 * Intro — a warm welcome in large serif type, beside one tall photograph.
 */

export default function Intro() {
  return (
    <section className="section intro" id="intro">
      <div className="container intro__grid">
        <div className="intro__words">
          <Reveal as="p" className="intro__text">
            <span className="intro__lead">Welcome to Sky Square ~ two grand halls, one house of celebrations.</span>{' '}
            Families and friends gather here for the days they will tell stories about for years. High above the
            streets of Uttara, Sky Square is a place where weddings glow, holud nights dance, and every guest is
            looked after like one of our own.
          </Reveal>
          <Reveal as="p" className="intro__text intro__note" delay={160}>
            Opening its doors on 16 December 2026.
          </Reveal>
        </div>

        <Reveal variant="mask" delay={120} className="intro__photo">
          <img
            className="media-img"
            src={img.heroPlatinum}
            alt="Platinum Hall's red aisle under a golden lit ceiling, set for a wedding"
            loading="lazy"
          />
        </Reveal>
      </div>
    </section>
  )
}
