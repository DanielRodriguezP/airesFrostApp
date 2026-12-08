import { Container } from '../components/ui/Container'
import { PhotoCredits } from '../components/ui/PhotoCredits'
import { SectionTitle } from '../components/ui/SectionTitle'
import { SystemCard } from '../components/ui/SystemCard'
import { systems, systemsHeading } from '../data/systems'

const activeSystems = systems.filter((system) => system.active)
const credits = activeSystems.map(({ name, image }) => ({ label: name, photo: image }))

export function SystemsSection() {
  return (
    <section id="sistemas" aria-labelledby="sistemas-title" className="bg-surface py-20 sm:py-24">
      <Container>
        <SectionTitle id="sistemas-title" align="center" {...systemsHeading} />

        {/* Flex centrado: la última fila queda equilibrada con cualquier cantidad de sistemas. */}
        <ul className="mt-12 flex flex-wrap justify-center gap-6">
          {activeSystems.map((system) => (
            <li key={system.id} className="w-full max-w-md sm:w-[calc(50%-0.75rem)] sm:max-w-none lg:w-[calc(33.333%-1rem)]">
              <SystemCard system={system} />
            </li>
          ))}
        </ul>

        <PhotoCredits items={credits} />
      </Container>
    </section>
  )
}
