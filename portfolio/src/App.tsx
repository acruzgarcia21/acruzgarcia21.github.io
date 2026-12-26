import { useEffect } from 'react'
import AdditionalProjects from './components/AdditionalProjects/AdditionalProjects'
import FeaturedProject from './components/FeaturedProject/FeaturedProject'
import GameplayShowcase from './components/GameplayShowcase/GameplayShowcase'
import Hero from './components/Hero/Hero'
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
      <main>
        <Hero />
        <GameplayShowcase />
        <FeaturedProject />
        <AdditionalProjects />
      </main>
    </>
  )
}

export default App
