import { halls } from '../data/site.js'
import { eventPages, hallPages } from '../data/pages.js'
import { Page, PageHero, Head, Story, Band, Cards, PlanBand } from './kit.jsx'
import './pages.css'

/* An event page (weddings, fairs & exhibitions): the story, the mood, what we offer, the halls. */
export default function EventPage({ id }) {
  const ev = eventPages[id]

  return (
    <Page>
      <PageHero image={ev.hero} title={ev.title} text={ev.lead} />

      <Story lead={ev.lead} text={ev.story} image={ev.features[0].image} />

      <Band image={ev.bandImage} title={ev.bandTitle} text={ev.bandText} />

      <section className="section ev-made">
        <div className="container">
          <Head title={['Made for', <em key="d">your day.</em>]} />
          <Cards items={ev.features} slider />
        </div>
      </section>

      <section className="section ab-soft">
        <div className="container">
          <Head title={[<>Choose your <em>hall.</em></>]} />
          <Cards
            cols={2}
            items={halls.map((h) => ({
              title: `${h.name} Hall`,
              text: h.specs.map(([, v]) => v).slice(0, 2).join(' · '),
              image: h.image,
              href: hallPages[h.id].slug,
            }))}
          />
        </div>
      </section>

      <PlanBand />
    </Page>
  )
}
