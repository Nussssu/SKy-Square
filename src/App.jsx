import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Hero from './sections/Hero.jsx'
import Intro from './sections/Intro.jsx'
import Facts from './sections/Facts.jsx'
import Expand from './sections/Expand.jsx'
import Halls from './sections/Halls.jsx'
import Occasions from './sections/Occasions.jsx'
import Mandate from './sections/Mandate.jsx'
import Amenities from './sections/Amenities.jsx'
import Gallery from './sections/Gallery.jsx'
import Visit from './sections/Visit.jsx'
import { useSmoothScroll } from './hooks/useSmoothScroll.js'
import './App.css'

export default function App() {
  useSmoothScroll()

  return (
    <>
      <span id="top" />
      <Navbar />
      <main>
        {/* the hero stays pinned while this panel slides up over it */}
        <div className="stack">
          <Hero />
          <div className="stack__panel">
            <Facts />
            <Intro />
          </div>
        </div>
        <Expand />
        <Halls />
        <Occasions />
        <Mandate />
        <Amenities />
        <Gallery />
        <Visit />
      </main>
      <Footer />
    </>
  )
}
