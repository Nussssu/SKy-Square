import CountUp from '../components/CountUp.jsx'
import Reveal from '../components/Reveal.jsx'
import { contact, facts } from '../data/site.js'
import { Values } from '../sections/Mandate.jsx'
import { about, photos } from '../data/pages.js'
import { Page, PageHero, Head, Story, PlanBand } from './kit.jsx'
import './pages.css'

/*
 * About Sky Square — one page for everything: who we are, the house in numbers,
 * our values (as on the home page), the team and joining us.
 * The old About links (/mission-and-values, /our-team, /join-us) open this page
 * at the right part.
 */

const ANCHORS = { '/mission-and-values': 'mission', '/our-team': 'team', '/join-us': 'careers' }

export default function About() {
  const anchor = ANCHORS[window.location.pathname.replace(/\/+$/, '')]

  return (
    <Page anchor={anchor}>
      <PageHero image={photos.exteriorNight} title="About Sky Square" text="Where every occasion becomes memorable." />

      {/* overview */}
      <Story lead="Welcome to Sky Square" text={about.overview[0]} image={photos.interiorTables} alt="Banquet tables set beneath warm lights" />

      {/* the house in numbers */}
      <section className="ab-facts">
        <div className="container ab-facts__grid">
          {facts.map((f, i) => (
            <Reveal className="ab-fact" key={f.label} delay={i * 100}>
              <strong>
                <CountUp value={f.value} delay={i * 100} />
                {f.suffix}
                {f.unit && <small> {f.unit}</small>}
              </strong>
              <span>{f.label}</span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* our values: the same four points, shown the same way as on the home page */}
      <section id="mission" aria-label="Our values">
        <Values />
      </section>

      {/* the team */}
      <section className="section" id="team">
        <div className="container">
          <Head title={['The people behind', <>every <em>event.</em></>]} />
          <div className="ab-team">
            {about.team.map((m, i) => (
              <Reveal className="ab-person" key={m.name} delay={(i % 4) * 90}>
                <div className="ab-person__photo">
                  <img src={m.photo} alt={m.name} loading="lazy" />
                </div>
                <h3>{m.name}</h3>
                <p>{m.role}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* joining us */}
      <section className="ab-careers" id="careers">
        <div className="container ab-careers__inner">
          <div>
            <Reveal as="h2" className="title">
              Join <em>our team</em>
            </Reveal>
            <Reveal as="p" className="lede" delay={120}>
              We are always glad to hear from warm, professional people who love hospitality, from the kitchen to the
              hall floor. Send us your CV and tell us how you would like to help.
            </Reveal>
          </div>
          <Reveal delay={200}>
            <a className="btn" href={`mailto:${contact.email}?subject=${encodeURIComponent('Career at Sky Square')}`}>
              Send your CV
            </a>
          </Reveal>
        </div>
      </section>

      <PlanBand />
    </Page>
  )
}
