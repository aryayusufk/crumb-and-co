import Button from "./Button"
import Container from "./Container"
import heroImage from "../assets/images/hero.webp"
import { waLink } from "../data/contact"

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="bg-cream py-8 lg:py-24">
      <Container className="grid gap-6 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <div className="max-w-[440px]">
            <h1 id="hero-title" lang="en" className="text-h1 text-balance">Good Cakes, Cozy Moments.</h1>

            <p className="text-body mt-3 text-mocha">Kue hangat dan tempat nyaman untuk harimu di Blok M</p>
          </div>

          <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:gap-4">
            <Button variant="primary" href="#our-menu" className="w-full lg:w-auto">Explore Our Menu</Button>
            <Button variant="whatsapp" href={waLink} external className="w-full lg:w-auto">Order via WhatsApp</Button>
          </div>
        </div>

        <img src={heroImage}
        alt="Croissant keemasan yang baru dipanggang di atas nampan panggang."
        width="1200"
        height="900"
        fetchPriority="high"
        decoding="async"
        className="aspect-[4/3] w-full rounded-lg object-cover lg:col-span-6 lg:col-start-7" />
      </Container>
    </section>
  )
}