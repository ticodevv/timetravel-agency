import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Destinations from './components/Destinations'
import Quiz from './components/Quiz'
import Reservation from './components/Reservation'
import Footer from './components/Footer'
import Chatbot from './components/Chatbot'

function App() {
  const [selectedDestination, setSelectedDestination] = useState(null)

  return (
    <div className="min-h-screen bg-dark-950">
      <Header />
      <main>
        <Hero />
        <About />
        <Destinations onSelectDestination={setSelectedDestination} />
        <Quiz />
        <Reservation selectedDestination={selectedDestination} />
      </main>
      <Footer />
      <Chatbot />
    </div>
  )
}

export default App
