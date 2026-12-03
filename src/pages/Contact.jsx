import { useState } from 'react'
import Reveal from '../components/Reveal.jsx'
import { Mail, Phone } from '../components/Icons.jsx'
import { EnquiryForm } from '../sections/Visit.jsx'
import { contact } from '../data/site.js'
import { eventNatures, heardFrom, photos, faqs } from '../data/pages.js'
import { Page, PageHero, Head, ContactList } from './kit.jsx'
import '../sections/Visit.css'
import './pages.css'

/*
 * Get in touch (/get-in-touch) and Event inquiries (/event-inquiries): the same
 * page, with the form asking for a message or for the event's details, and
 * a few quick answers (FAQ) below it.
 */
export default function Contact({ mode = 'touch' }) {
  const inquiry = mode === 'inquiry'
  const [open, setOpen] = useState(0) // which FAQ answer is open

  return (
    <Page>
      <PageHero
        image={inquiry ? photos.heroPlatinum : photos.entrance}
        title={inquiry ? 'Event Inquiries' : 'Get in Touch'}
        text={inquiry ? "Tell us about your day and we'll plan it with you." : 'We would love to hear from you.'}
        small
      />

      <section className="section">
        <div className="container ct-grid">
          <div className="ct-info">
            <Head title={['In the heart', <>of <em>Uttara.</em></>]} align="left" />
            <ContactList />

            <div className="ct-desks">
              <Reveal className="ct-desk">
                <h3>Booking inquiries</h3>
                <a href={`tel:${contact.phone}`}>
                  <Phone width={16} height={16} /> {contact.phoneDisplay}
                </a>
                <a href={`mailto:${contact.email}`}>
                  <Mail width={16} height={16} /> {contact.email}
                </a>
              </Reveal>
              <Reveal className="ct-desk" delay={100}>
                <h3>Catering inquiries</h3>
                <a href={`tel:${contact.phone}`}>
                  <Phone width={16} height={16} /> {contact.phoneDisplay}
                </a>
                <a href={`mailto:${contact.email}`}>
                  <Mail width={16} height={16} /> {contact.email}
                </a>
              </Reveal>
            </div>

            <Reveal variant="mask" className="ct-map">
              <iframe title="Sky Square Convention Hall on the map" src={contact.mapEmbed} loading="lazy" />
            </Reveal>
          </div>

          <Reveal className="ct-form" delay={150}>
            {inquiry ? (
              <EnquiryForm title="Send us your inquiry" events={eventNatures} sources={heardFrom} />
            ) : (
              <EnquiryForm title="Send us a message" />
            )}
          </Reveal>
        </div>
      </section>

      {/* quick answers: the title on the left, the questions on the right */}
      <section className="section ct-faq" id="faq">
        <div className="container ct-faq__grid">
          <div className="ct-faq__head">
            <Head
              title={[<>Questions, <em>answered.</em></>]}
              text="Everything guests usually ask before they book: the halls, the food, the parking and the date."
              align="left"
            />
            <Reveal variant="mask" className="ct-faq__photo">
              <img src={photos.banquetLights} alt="A Sky Square hall set for a celebration" loading="lazy" />
            </Reveal>
          </div>
          <ul className="fq-list">
            {faqs.map((f, i) => (
              <li key={f.q} className={open === i ? 'is-open' : ''}>
                <button className="fq-q" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                  <span>{f.q}</span>
                  <span className="fq-plus" aria-hidden="true" />
                </button>
                <div className="fq-a">
                  <div>
                    <p>{f.a}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Page>
  )
}
