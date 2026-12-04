import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import Reveal, { Lines } from '../components/Reveal.jsx'
import OffCanvas from '../components/OffCanvas.jsx'
import { Arrow, ArrowUpRight, Mail, Phone, Pin } from '../components/Icons.jsx'
import { useSmoothScroll } from '../hooks/useSmoothScroll.js'
import { contact } from '../data/site.js'
import { photos } from '../data/pages.js'
import '../App.css'
import './kit.css'

/*
 * The building blocks of every inner page, cut from the home page: the same
 * header, menu and footer, a full-photo hero, the large serif "story", the photo
 * band, sharp cards with a corner arrow, a list of specs and a closing call to plan.
 */

/** The page frame: header, page, footer; jumps to #hash (or a given anchor) on load. */
export function Page({ children, anchor }) {
  useSmoothScroll()
  useEffect(() => {
    const id = anchor || window.location.hash.slice(1)
    if (!id) return
    const t = setTimeout(() => {
      const el = document.getElementById(id)
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 24, behavior: 'instant' })
    }, 60)
    return () => clearTimeout(t)
  }, [anchor])

  return (
    <>
      <span id="top" />
      <Navbar />
      <main className="pg">{children}</main>
      <Footer />
    </>
  )
}

/** Full-bleed photo with the page title set low on the left. */
export function PageHero({ image, title, text, small = false }) {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const t = requestAnimationFrame(() => setReady(true))
    return () => cancelAnimationFrame(t)
  }, [])

  return (
    <section className={`pg-hero ${small ? 'pg-hero--small' : ''} ${ready ? 'is-ready' : ''}`} data-nav-image="1">
      <div className="pg-hero__media">
        <img src={image} alt="" fetchpriority="high" />
      </div>
      <div className="pg-hero__veil" aria-hidden="true" />
      <div className="container pg-hero__content">
        <h1 className="pg-hero__title">
          <span>{title}</span>
        </h1>
        {text && <p className="pg-hero__text">{text}</p>}
      </div>
    </section>
  )
}

/** A centred section title, the same size as the home page's titles. */
export function Head({ title, text, align = 'center', light = false }) {
  return (
    <header className={`pg-head pg-head--${align} ${light ? 'pg-head--light' : ''}`}>
      <Lines className="title pg-head__title" lines={Array.isArray(title) ? title : [title]} />
      {text && (
        <Reveal as="p" className="lede pg-head__text" delay={150}>
          {text}
        </Reveal>
      )}
    </header>
  )
}

/** Large serif words beside one tall photo, like the home page's welcome. */
export function Story({ lead, text, image, alt = '', flip = false, children }) {
  return (
    <section className="section pg-story">
      <div className={`container pg-story__grid ${flip ? 'is-flip' : ''}`}>
        <div className="pg-story__words">
          <Reveal as="p" className="pg-story__text">
            {lead && <span className="pg-story__lead">{lead} ~ </span>}
            {text}
          </Reveal>
          {children && (
            <Reveal className="pg-story__more" delay={160}>
              {children}
            </Reveal>
          )}
        </div>
        <Reveal variant="mask" delay={120} className="pg-story__photo">
          <img className="media-img" src={image} alt={alt} loading="lazy" />
        </Reveal>
      </div>
    </section>
  )
}

/** A full-width photo band with centred words, like "The Venue of Choice". */
export function Band({ image, title, text, cta }) {
  return (
    <section className="pg-band">
      <div className="pg-band__inner">
        <img className="pg-band__img" src={image} alt="" loading="lazy" />
        <div className="pg-band__veil" aria-hidden="true" />
        <div className="container pg-band__copy">
          <Reveal as="h2" className="pg-band__title">
            {title}
          </Reveal>
          {text && (
            <Reveal as="p" className="pg-band__text" delay={120}>
              {text}
            </Reveal>
          )}
          {cta && (
            <Reveal delay={240}>
              <a href={cta.href} className="pg-band__btn">
                {cta.label} <Arrow width={16} height={16} />
              </a>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  )
}

/** Sharp photo cards; a small corner arrow shows the ones that open a page. */
export function Cards({ items, cols = 3, slider = false }) {
  const grid = (
    <div className={`pg-cards pg-cards--${cols} ${slider ? 'ocs-track' : ''}`}>
      {items.map((c, i) => {
        const Tag = c.href ? 'a' : 'div'
        return (
          <Reveal as={Tag} href={c.href} key={c.title} className={`pg-card ${c.href ? 'is-link' : ''}`} delay={i * 100}>
            {c.image && (
              <div className="pg-card__img">
                <img src={c.image} alt="" loading="lazy" />
                {c.href && (
                  <span className="pg-card__go" aria-hidden="true">
                    <ArrowUpRight width={16} height={16} />
                  </span>
                )}
              </div>
            )}
            <h3 className="pg-card__title">{c.title}</h3>
            {c.text && <p className="pg-card__text">{c.text}</p>}
          </Reveal>
        )
      })}
    </div>
  )
  // phones: an off-canvas slider with arrows and dots, when asked for
  return slider ? (
    <OffCanvas count={items.length} label="card">
      {grid}
    </OffCanvas>
  ) : (
    grid
  )
}

/** Label / value rows, as in the halls' details. */
export function Specs({ rows }) {
  return (
    <dl className="pg-specs">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  )
}

/** Address, phone and email, with icons. */
export function ContactList() {
  return (
    <ul className="pg-contact">
      <li>
        <Pin />
        <address>
          {contact.addressLines.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </address>
      </li>
      <li>
        <Phone />
        <a href={`tel:${contact.phone}`}>{contact.phoneDisplay}</a>
      </li>
      <li>
        <Mail />
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
      </li>
    </ul>
  )
}

/** The closing band on every page: let's get planning. */
export function PlanBand() {
  return (
    <Band
      image={photos.heroBanquet}
      title="Let's get planning"
      text="Tell us about your day through our event enquiry form and we'll come back with dates, layouts and a plan."
      cta={{ href: '/event-inquiries', label: 'Book your event' }}
    />
  )
}
