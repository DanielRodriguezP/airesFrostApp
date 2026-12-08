import type { SectionHeading, System } from '../types'
import { cassettePhoto, ductedPhoto, floorCeilingPhoto, splitPhoto, vrfPhoto } from './photos'

/** Textos de la sección Sistemas (contenido demostrativo, editable). */
export const systemsHeading: SectionHeading = {
  eyebrow: 'Sistemas',
  title: 'Un sistema para cada tipo de espacio',
  description:
    'La elección depende del área, la distribución y el uso. Estas son las alternativas más habituales para hogares, comercios y edificios.',
}

/** Catálogo demostrativo: pendiente de validación por el propietario. */
export const systems: System[] = [
  {
    id: 'split',
    name: 'Aire acondicionado Split',
    description: 'Sistema de unidad interior y exterior para climatizar habitaciones, oficinas y espacios individuales.',
    applications: ['Habitaciones', 'Salas', 'Oficinas pequeñas'],
    mainBenefit: 'Climatiza cada espacio de forma independiente.',
    image: splitPhoto,
    whatsappMessage: 'Hola, Aires Frost. Quisiera recibir información sobre sistemas de aire acondicionado Split.',
    active: true,
  },
  {
    id: 'cassette',
    name: 'Aire acondicionado Cassette',
    description: 'Equipo empotrado en el techo que distribuye el aire en varias direcciones.',
    applications: ['Locales comerciales', 'Restaurantes', 'Oficinas abiertas'],
    mainBenefit: 'Reparte el aire de forma uniforme sin ocupar paredes.',
    image: cassettePhoto,
    whatsappMessage: 'Hola, Aires Frost. Quisiera recibir información sobre sistemas de aire acondicionado Cassette.',
    active: true,
  },
  {
    id: 'ductos',
    name: 'Aire acondicionado por ductos',
    description: 'Sistema centralizado que lleva el aire acondicionado a los ambientes a través de una red de ductos.',
    applications: ['Viviendas amplias', 'Oficinas', 'Comercios'],
    mainBenefit: 'Climatización discreta: solo quedan visibles las rejillas.',
    image: ductedPhoto,
    whatsappMessage: 'Hola, Aires Frost. Quisiera recibir información sobre sistemas de aire acondicionado por ductos.',
    active: true,
  },
  {
    id: 'vrf-vrv',
    name: 'Sistemas VRF / VRV',
    description: 'Solución de flujo de refrigerante variable para proyectos que necesitan controlar varias zonas.',
    applications: ['Edificios', 'Hoteles', 'Clínicas', 'Sedes corporativas'],
    mainBenefit: 'Control por zonas con la capacidad ajustada a la demanda.',
    image: vrfPhoto,
    whatsappMessage: 'Hola, Aires Frost. Quisiera recibir información sobre sistemas VRF / VRV.',
    active: true,
  },
  {
    id: 'piso-techo',
    name: 'Aire acondicionado piso-techo',
    description: 'Equipo versátil que se instala suspendido del techo o a baja altura en la pared.',
    applications: ['Locales comerciales', 'Salones', 'Bodegas pequeñas'],
    mainBenefit: 'Mayor capacidad cuando no es posible empotrar el equipo.',
    image: floorCeilingPhoto,
    whatsappMessage: 'Hola, Aires Frost. Quisiera recibir información sobre sistemas de aire acondicionado piso-techo.',
    active: true,
  },
]
