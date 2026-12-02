import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Work from './components/Work.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <div id="top">
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Work />
      </main>
      <Footer />
    </div>
  )
}

export default App
