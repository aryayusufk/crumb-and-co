import Navbar from './components/Navbar'
import Hero from './components/Hero'

export default function App() {
  return (
    <div id="top">
      <Navbar />
      <main>
        <Hero />

        <section id="our-menu" className="min-h-screen bg-sand px-5 py-16 md:px-8">
          <h2 className="text-h2 mx-auto max-w-content">Our Menu</h2>
        </section>

        <section id="about-us" className="min-h-screen px-5 py-16 md:px-8">
          <h2 className="text-h2 mx-auto max-w-content">About Us</h2>
        </section>
        
        <section id="visit-us" className="min-h-screen bg-sand px-5 py-16 md:px-8">
          <h2 className="text-h2 mx-auto max-w-content">Visit Us</h2>
        </section>
      </main>
    </div>
  )
}