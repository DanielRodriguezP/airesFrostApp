import { Building2, Factory, House } from 'lucide-react'
import heroImage from '../assets/images/hero-technician-900.jpeg'
import type { HeroContent } from '../types'

/** Contenido del Hero (textos demostrativos, pendientes de validación por el propietario). */
export const heroContent: HeroContent = {
  eyebrow: 'Climatización en Medellín y Antioquia',
  title: 'El clima perfecto',
  titleHighlight: 'para cada espacio',
  subtitle:
    'Soluciones integrales de aire acondicionado para hogares, empresas e instalaciones industriales en Medellín y Antioquia.',
  primaryCta: { label: 'Cotizar por WhatsApp', whatsappContext: 'general' },
  secondaryCta: { label: 'Explorar servicios', target: 'servicios' },
  segments: [
    { label: 'Hogares', icon: House },
    { label: 'Empresas', icon: Building2 },
    { label: 'Industria', icon: Factory },
  ],
  highlights: ['Asesoría técnica', 'Instalación', 'Mantenimiento'],
  image: {
    src: heroImage,
    srcSet: `${heroImage} 1200w`,
    width: 1200,
    height: 1600,
    alt: 'Técnico sobre una escalera trabajando con un cilindro de gas refrigerante bajo el techo de una instalación',
  },
  imageBadge: {
    title: 'Asesoría para cada proyecto',
    description: 'Te orientamos para elegir la solución adecuada a tu espacio.',
  },
}
