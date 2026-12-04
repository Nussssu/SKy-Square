import { Arrow } from '../components/Icons.jsx'
import Reveal from '../components/Reveal.jsx'
import photo from '../assets/img/hero-banquet.webp'
import './Expand.css'

/*
 * Expand — one full-width photograph band with a short line and a call to action
 * set in its centre. Copy: the current site's Wedding page ("The Venue of Choice").
 */

export default function Expand() {
  return (
    <section className="expand" aria-label="The venue of choice">
      <div className="expand__band">
        <img
          className="expand__img"
          src={photo}
          alt="Brass pitchers and a glowing crystal tree on a buffet set-up"
          loading="lazy"
        />
        <div className="expand__veil" aria-hidden="true" />

        <div className="container expand__copy">
          <Reveal as="h2" className="expand__title">
            The Venue of Choice
          </Reveal>
          <Reveal as="p" className="expand__text" delay={120}>
            Where every wedding, reception and holud night becomes memorable.
          </Reveal>
          <Reveal delay={240}>
            <a href="/venues" className="expand__btn">
              Discover <Arrow width={16} height={16} />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
