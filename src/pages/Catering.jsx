import { contact } from '../data/site.js'
import { photos } from '../data/pages.js'
import { Page, PageHero, Head, Story, Band, Cards, PlanBand } from './kit.jsx'
import './pages.css'

/* Sky Square Catering: one-stop catering for every function. */
export default function Catering() {
  return (
    <Page>
      <PageHero image={photos.catering} title="Sky Square Catering" text="Taste, hygiene and service you can rely on." />

      <Story
        lead="Sky Square Catering"
        text="A one-stop catering service for every kind of function: corporate events, weddings, holud nights and birthdays, prepared with care for taste and hygiene, and served on time."
        image={photos.weddingDecor}
        alt="A buffet set for a wedding evening"
      />

      <section className="section ab-soft">
        <div className="container">
          <Head
            title={['Menus for', <><em>every</em> occasion.</>]}
            text="Ask us for the full menus and we will shape them around your guests and your budget."
          />
          <Cards
            items={[
              { title: 'Wedding menu', text: 'For weddings and receptions, large or small.', image: photos.banquetLights, href: '/event-inquiries' },
              { title: 'Holud menu', text: 'Made for the colour and music of a holud night.', image: photos.holud, href: '/event-inquiries' },
              { title: 'Corporate & birthdays', text: 'For meetings, seminars, launches and birthdays.', image: photos.corporate, href: '/event-inquiries' },
            ]}
          />
        </div>
      </section>

      <Band
        image={photos.restaurant}
        title="Sky Square Restaurant"
        text="Fine dining for family, friends and business guests, on site."
        cta={{ href: '/restaurant', label: 'Visit the restaurant' }}
      />

      <section className="section">
        <div className="container ct-call">
          <Head
            title={['Catering', <em key="e">enquiries</em>]}
            text={`Call ${contact.phoneDisplay} or email ${contact.email}, or send us your event details.`}
          />
          <a className="btn" href="/event-inquiries">
            Enquire about catering
          </a>
        </div>
      </section>

      <PlanBand />
    </Page>
  )
}
