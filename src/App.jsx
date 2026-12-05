import Navbar from './components/Navbar'
import Hero from './components/Hero'
import MenuCard from './components/menuCard'
import { menu } from './data/menu'

export default function App() {
  return (
    <div id="top">
      <Navbar />
      <main>
        <Hero />

        <section id="our-menu" className="bg-sand px-5 py-16 md:px-8">
          <div className="mx-auto max-w-content">
            <h2 className="text-h2">Our Menu</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {menu.map((item) => (
                <MenuCard key={item.id} item={item} />
              ))}
            </div>
          </div>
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