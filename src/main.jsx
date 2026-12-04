import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/global.css'
import App from './App.jsx'
import Preloader from './components/Preloader.jsx'
import About from './pages/About.jsx'
import Hall from './pages/Hall.jsx'
import Venues from './pages/Venues.jsx'
import GalleryPage from './pages/GalleryPage.jsx'
import EventPage from './pages/EventPage.jsx'
import Catering from './pages/Catering.jsx'
import Restaurant from './pages/Restaurant.jsx'
import Contact from './pages/Contact.jsx'
import { Rates, Offers, News, Faq, NotFound } from './pages/InfoPages.jsx'

// Each address of the current site opens its page. The About links all open the
// one About page (it scrolls to the right part on its own).
const ROUTES = {
  '/': App,
  '/overview': About,
  '/about': About,
  '/mission-and-values': About,
  '/our-team': About,
  '/join-us': About,
  '/hall/hall-1-premium-duplex': () => <Hall id="premium" />,
  '/hall/hall-2-platinum': () => <Hall id="platinum" />,
  '/venues': Venues,
  '/photo-gallery': GalleryPage,
  '/events/wedding': () => <EventPage id="wedding" />,
  '/events/fair-exhibitions': () => <EventPage id="fair" />,
  '/events/holud-night': () => <EventPage id="holud" />,
  '/events/corporate-agm': () => <EventPage id="corporate" />,
  '/events/birthday': () => <EventPage id="birthday" />,
  '/catering': Catering,
  '/restaurant': Restaurant,
  '/get-in-touch': () => <Contact mode="touch" />,
  '/event-inquiries': () => <Contact mode="inquiry" />,
  '/rate-and-fees': Rates,
  '/current-offers': Offers,
  '/news-and-media': News,
  '/faq': Faq,
}

const path = window.location.pathname.replace(/\/+$/, '') || '/'
const Page = ROUTES[path] || NotFound

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Preloader />
    <Page />
  </StrictMode>,
)
