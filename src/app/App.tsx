import { Footer } from '../components/layout/Footer'
import { Header } from '../components/layout/Header'
import { WhatsAppButton } from '../components/layout/WhatsAppButton'
import { AboutSection } from '../sections/AboutSection'
import { HeroSection } from '../sections/HeroSection'
import { IndustrialSection } from '../sections/IndustrialSection'
import { ServicesSection } from '../sections/ServicesSection'
import { SystemsSection } from '../sections/SystemsSection'

export function App() {
  return (
    <>
      <Header />
      <main id="contenido" tabIndex={-1} className="outline-none">
        <HeroSection />
        <SystemsSection />
        <ServicesSection />
        <IndustrialSection />
        <AboutSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
