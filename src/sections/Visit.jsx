import Reveal, { Lines } from '../components/Reveal.jsx'
import { Arrow, ArrowUpRight, Mail, Phone, Pin } from '../components/Icons.jsx'
import { useParallax } from '../hooks/useParallax.js'
import { contact } from '../data/site.js'
import img from '../assets/images.js'
import './Visit.css'

export default function Visit() {
  const bg = useParallax(0.14)

  return (
    <>
      <section className="section visit" id="visit">
        <div className="container visit__grid">
          <div className="visit__info">
            <Reveal as="p" className="eyebrow">Find us</Reveal>
            <Lines className="title visit__title" lines={['In the heart', <>of <em>Uttara.</em></>]} />

            <ul className="visit__list">
              <Reveal as="li" delay={100}>
                <Pin />
                <address>
                  {contact.addressLines.map((l) => (
                    <span key={l}>{l}</span>
                  ))}
                </address>
              </Reveal>
              <Reveal as="li" delay={180}>
                <Phone />
                <a href={`tel:${contact.phone}`}>{contact.phoneDisplay}</a>
              </Reveal>
              <Reveal as="li" delay={260}>
                <Mail />
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </Reveal>
            </ul>

            <Reveal delay={340}>
              <a className="link" href={contact.directions} target="_blank" rel="noopener noreferrer">
                Get directions <ArrowUpRight width={16} height={16} />
              </a>
            </Reveal>
          </div>

          <Reveal variant="mask" className="visit__map" delay={120}>
            <iframe
              title="Sky Square Convention Hall on the map"
              src={contact.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
      </section>

      <section className="cta" aria-label="Start planning">
        <div className="cta__bg" aria-hidden="true">
          <img ref={bg} src={img.hallPlatinum2} alt="" loading="lazy" />
        </div>
        <div className="container cta__inner">
          <Reveal as="p" className="eyebrow eyebrow--light">Let&apos;s get planning</Reveal>
          <Lines className="cta__title" lines={['Tell us about', <>your <em>day.</em></>]} />
          <Reveal as="p" className="cta__text" delay={150}>
            Share a few details through our event enquiry form and we&apos;ll come back with dates, layouts and a plan
            that fits your guests and your budget.
          </Reveal>
          <Reveal className="cta__actions" delay={250}>
            <a href="/event-inquiries" className="btn btn--brass">
              Start an enquiry <Arrow />
            </a>
            <a href={`tel:${contact.phone}`} className="link cta__call">
              Or call {contact.phoneDisplay}
            </a>
          </Reveal>
        </div>
      </section>
    </>
  )
}
