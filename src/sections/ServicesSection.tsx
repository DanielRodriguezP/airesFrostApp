import { WhatsAppIcon } from '../components/ui/BrandIcons'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { SectionTitle } from '../components/ui/SectionTitle'
import { ServiceCard } from '../components/ui/ServiceCard'
import { services, servicesCta, servicesHeading } from '../data/services'
import { buildWhatsAppUrl } from '../lib/whatsapp'

const activeServices = services.filter((service) => service.active)

export function ServicesSection() {
  return (
    <section id="servicios" aria-labelledby="servicios-title" className="bg-white py-20 sm:py-24">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-14">
        {/* Columna fija en escritorio mientras se recorre el panel de servicios. */}
        <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <SectionTitle id="servicios-title" {...servicesHeading} />

          <div className="mt-8 rounded-[2rem] bg-brand-600 p-6 text-white sm:p-8">
            <p className="font-display text-xl font-semibold">{servicesCta.title}</p>
            <p className="mt-1 mb-5 text-sm text-white/80">{servicesCta.description}</p>
            <Button href={buildWhatsAppUrl()} external variant="ghostLight" icon={<WhatsAppIcon size={18} />}>
              {servicesCta.label}
            </Button>
          </div>
        </div>

        {/* El fondo gris asoma por los huecos de 1px y dibuja la retícula. */}
        <ul className="grid gap-px overflow-hidden rounded-[2rem] bg-brand-100 shadow-soft ring-1 ring-brand-100 sm:grid-cols-2 lg:col-span-8">
          {activeServices.map((service) => (
            <li key={service.id}>
              <ServiceCard service={service} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
