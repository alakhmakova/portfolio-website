import { useEffect } from 'react'
import Hero from '../components/Hero.jsx'
import About from '../components/About.jsx'
import Skills from '../components/Skills.jsx'
import Work from '../components/Work.jsx'
import Journey from '../components/Journey.jsx'
import Contact from '../components/Contact.jsx'

// Home page: all sections of the portfolio, one after another.
function HomePage() {
  // When the page opens with an address like /#work (for example from a
  // project page), scroll to that section after React has shown it.
  useEffect(() => {
    if (window.location.hash) {
      const section = document.querySelector(window.location.hash)
      if (section) {
        section.scrollIntoView()
      }
    }
  }, [])

  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Work />
      <Journey />
      <Contact />
    </>
  )
}

export default HomePage
