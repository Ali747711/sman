import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Stats from './components/Stats'
import VictoriaRace from './components/VictoriaRace'
import BrotherSection from './components/BrotherSection'
import Goals from './components/Goals'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Stats />
        <VictoriaRace />
        <BrotherSection />
        <Goals />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
