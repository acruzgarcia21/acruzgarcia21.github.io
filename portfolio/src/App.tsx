import GameplayShowcase from './components/GameplayShowcase/GameplayShowcase'
import Hero from './components/Hero/Hero'
import Navbar from './components/Navbar/Navbar'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <GameplayShowcase />
      </main>
    </>
  )
}

export default App
