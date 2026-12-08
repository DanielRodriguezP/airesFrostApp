import { Building2, Compass, Factory, Handshake, House, MessagesSquare, Ruler, ShieldCheck, Target, Users } from 'lucide-react'
import type { AboutContent } from '../types'
import { aboutInstallationPhoto, aboutRooftopPhoto } from './photos'

/**
 * Contenido institucional PROVISIONAL: pendiente de validación por el propietario.
 * No incluir años de experiencia, certificaciones, clientes ni cifras sin soporte.
 */
export const aboutContent: AboutContent = {
  heading: {
    eyebrow: 'Nosotros',
    title: 'Climatización pensada para cada espacio',
    description:
      'En Aires Frost ofrecemos asesoría, instalación y mantenimiento de sistemas de aire acondicionado para hogares, empresas e industria.',
  },
  photos: { main: aboutInstallationPhoto, secondary: aboutRooftopPhoto },
  blocks: [
    {
      id: 'quienes-somos',
      title: 'Quiénes somos',
      description: 'Una empresa dedicada a soluciones de aire acondicionado y climatización en Medellín y Antioquia.',
      icon: Users,
    },
    {
      id: 'proposito',
      title: 'Nuestro propósito',
      description: 'Contribuir al confort y bienestar de las personas en los espacios donde viven y trabajan.',
      icon: Target,
    },
    {
      id: 'enfoque',
      title: 'Enfoque de trabajo',
      description: 'Escuchamos la necesidad, revisamos las condiciones del espacio y proponemos la alternativa adecuada.',
      icon: Compass,
    },
    {
      id: 'compromiso',
      title: 'Compromiso con nuestros clientes',
      description: 'Buscamos explicar con claridad cada recomendación para que decidas con información.',
      icon: Handshake,
    },
  ],
  valuesTitle: 'Nuestros valores',
  values: [
    { id: 'responsabilidad', title: 'Responsabilidad', description: 'Cuidamos cada espacio y equipo.', icon: ShieldCheck },
    { id: 'transparencia', title: 'Transparencia', description: 'Información clara y sin rodeos.', icon: MessagesSquare },
    { id: 'rigor', title: 'Rigor técnico', description: 'Decisiones según cada instalación.', icon: Ruler },
    { id: 'cercania', title: 'Cercanía', description: 'Atención atenta a tu necesidad.', icon: Handshake },
  ],
  audiencesTitle: 'A quién atendemos',
  audiences: [
    { id: 'residencial', title: 'Residencial', description: 'Habitaciones, salas y apartamentos.', icon: House },
    { id: 'comercial', title: 'Comercial', description: 'Oficinas, locales y establecimientos.', icon: Building2 },
    { id: 'industrial', title: 'Industrial', description: 'Plantas, bodegas y grandes superficies.', icon: Factory },
  ],
  coverage: {
    title: 'Cobertura en Medellín y Antioquia',
    description: 'Escríbenos por WhatsApp y cuéntanos dónde está tu espacio y qué necesitas.',
  },
}
