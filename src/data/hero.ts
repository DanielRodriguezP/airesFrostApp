import { Building2, Factory, House } from 'lucide-react'
import heroImage1600 from '../assets/images/hero-technician-1600.jpg'
import heroImage900 from '../assets/images/hero-technician-900.jpg'
import type { HeroContent } from '../types'

/**
 * Contenido del Hero (demostrativo, autorizado por el propietario).
 * Fotografía ilustrativa: Unsplash (@jmuniz), licencia Unsplash.
 * Reemplazar por fotografías reales de la empresa cuando estén disponibles.
 */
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
    src: heroImage1600,
    srcSet: `${heroImage900} 900w, ${heroImage1600} 1600w`,
    width: 1600,
    height: 1067,
    alt: 'Técnico conectando una manguera de servicio a la unidad condensadora de un sistema de aire acondicionado',
  },
  imageBadge: {
    title: 'Asesoría para cada proyecto',
    description: 'Te orientamos para elegir la solución adecuada a tu espacio.',
  },
}
