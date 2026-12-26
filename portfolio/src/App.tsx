import { useEffect } from 'react'
import SelectedProjects from './components/SelectedProjects/SelectedProjects'
import FeaturedProject from './components/FeaturedProject/FeaturedProject'
import GameplayShowcase from './components/GameplayShowcase/GameplayShowcase'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import Footer from './components/Footer/Footer'
import Navbar from './components/Navbar/Navbar'

function App() {
  useEffect(() => {
    // Cross-page fragments can arrive before React mounts the target section.
    const [navigation] = performance.getEntriesByType('navigation')
    if (navigation instanceof PerformanceNavigationTiming && navigation.type === 'back_forward') return

    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [])

  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <GameplayShowcase />
        <FeaturedProject />
        <SelectedProjects />
        <About />
      </main>
      <Footer />
    </>
  )
}

export default App
