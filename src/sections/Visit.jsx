import { useState } from 'react'
import Reveal, { Lines } from '../components/Reveal.jsx'
import { Arrow, ArrowUpRight, Mail, Phone, Pin } from '../components/Icons.jsx'
import { contact, occasions } from '../data/site.js'
import './Visit.css'

/*
 * The enquiry form. There is no server behind the site yet, so sending it opens the
 * visitor's email app with everything filled in, addressed to the venue.
 */
export function EnquiryForm({ events = occasions.map((o) => o.title).concat('Something else'), sources = null, title = 'Plan your event' }) {
  const [sent, setSent] = useState(false)

  const onSubmit = (e) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const lines = [
      `Name: ${f.get('name')}`,
      `Phone: ${f.get('phone')}`,
      `Email: ${f.get('email')}`,
      `Event: ${f.get('event')}`,
      `Date: ${f.get('date') || 'Not decided yet'}`,
      `Guests: ${f.get('guests') || 'Not sure yet'}`,
      ...(sources ? [`Heard about us: ${f.get('source')}`] : []),
      '',
      f.get('message') || '',
    ]
    const subject = `Event enquiry: ${f.get('event')} (${f.get('name')})`
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      lines.join('\n'),
    )}`
    setSent(true)
  }

  // once sent, the box thanks the guest in place of the form
  if (sent) {
    return (
      <div className="enquiry enquiry--thanks" role="status">
        <span className="enquiry__tick" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="m5 12.5 4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <p className="enquiry__title">Thank you!</p>
        <p className="enquiry__sub enquiry__sub--thanks">
          Your enquiry is ready to go: your email app should have opened with everything filled in, so just press
          send. Our team will come back to you with dates and a plan. If your email app didn&apos;t open, call us on{' '}
          <a href={`tel:${contact.phone}`}>{contact.phoneDisplay}</a>.
        </p>
        <button type="button" className="enquiry__again" onClick={() => setSent(false)}>
          Send another enquiry
        </button>
      </div>
    )
  }

  return (
    <form className="enquiry" onSubmit={onSubmit}>
      <p className="enquiry__title">{title}</p>
      <p className="enquiry__sub">Tell us a little about your day and we will come back with dates and a plan.</p>

      <div className="enquiry__grid">
        <label className="enquiry__field">
          <span>Full name</span>
          <input name="name" type="text" autoComplete="name" required />
        </label>
        <label className="enquiry__field">
          <span>Phone</span>
          <input name="phone" type="tel" autoComplete="tel" required />
        </label>
        <label className="enquiry__field enquiry__field--wide">
          <span>Email</span>
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label className="enquiry__field">
          <span>Event type</span>
          <select name="event" defaultValue={events[0]} required>
            {events.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label className="enquiry__field">
          <span>Event date</span>
          <input name="date" type="date" />
        </label>
        <label className="enquiry__field enquiry__field--wide">
          <span>Number of guests</span>
          <input name="guests" type="number" min="1" inputMode="numeric" />
        </label>
        {sources && (
          <label className="enquiry__field enquiry__field--wide">
            <span>How did you hear about us?</span>
            <select name="source" defaultValue={sources[0]}>
              {sources.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
        )}
        <label className="enquiry__field enquiry__field--wide">
          <span>Message</span>
          <textarea name="message" rows="4" />
        </label>
      </div>

      <button type="submit" className="btn enquiry__send">
        Send enquiry <Arrow />
      </button>
    </form>
  )
}

export default function Visit() {
  return (
    <>
      <section className="section visit" id="visit">
        <div className="container visit__grid">
          <div className="visit__info">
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

            <Reveal delay={340} className="visit__directions">
              <a className="link" href={contact.directions} target="_blank" rel="noopener noreferrer">
                Get directions <ArrowUpRight width={16} height={16} />
              </a>
            </Reveal>

            {/* a small map beneath the words */}
            <Reveal variant="mask" className="visit__map" delay={420}>
              <iframe
                title="Sky Square Convention Hall on the map"
                src={contact.mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </Reveal>
          </div>

          <Reveal className="visit__form" delay={160}>
            <EnquiryForm />
          </Reveal>
        </div>
      </section>
    </>
  )
}
