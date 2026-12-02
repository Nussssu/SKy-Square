import Reveal from '../components/Reveal.jsx'
import { Mail, Phone } from '../components/Icons.jsx'
import { EnquiryForm } from '../sections/Visit.jsx'
import { contact } from '../data/site.js'
import { eventNatures, heardFrom, photos } from '../data/pages.js'
import { Page, PageHero, Head, ContactList } from './kit.jsx'
import '../sections/Visit.css'
import './pages.css'

/*
 * Get in touch (/get-in-touch) and Event inquiries (/event-inquiries): the same
 * page, with the form asking for a message or for the event's details.
 */
export default function Contact({ mode = 'touch' }) {
  const inquiry = mode === 'inquiry'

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
    </Page>
  )
}
