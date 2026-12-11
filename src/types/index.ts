import type { LucideIcon } from 'lucide-react'

/** Identificadores de las secciones del One Page (se usan como anclas #id). */
export type SectionId =
  | 'inicio'
  | 'sistemas'
  | 'servicios'
  | 'industrial'
  | 'nosotros'

export interface NavItem {
  id: SectionId
  label: string
}

/** Contextos para los que existe un mensaje predefinido de WhatsApp. */
export type WhatsAppContext =
  | 'general'
  | 'installation'
  | 'maintenance'
  | 'systems'
  | 'industrial'

export interface SocialNetwork {
  id: 'instagram' | 'facebook' | 'tiktok' | 'linkedin'
  label: string
  handle: string
  url: string
}

export interface CompanyInfo {
  name: string
  legalName: string | null
  tagline: string
  description: string
  location: string
  /** Número en formato internacional, solo dígitos (requerido por wa.me). */
  whatsapp: string
  phone: string | null
  email: string | null
  /** Datos pendientes de confirmar por el propietario: `null` = no se muestran. */
  address: string | null
  businessHours: string | null
  socialNetworks: SocialNetwork[]
}

export interface AudienceSegment {
  label: string
  icon: LucideIcon
}

export interface HeroContent {
  eyebrow: string
  title: string
  /** Continuación del título que se resalta con el color corporativo. */
  titleHighlight: string
  subtitle: string
  primaryCta: { label: string; whatsappContext: WhatsAppContext }
  secondaryCta: { label: string; target: SectionId }
  segments: AudienceSegment[]
  highlights: string[]
  image: {
    src: string
    srcSet: string
    width: number
    height: number
    alt: string
  }
  imageBadge: { title: string; description: string }
}

/** Fotografía de catálogo; las de terceros incluyen la atribución que exigen las licencias CC. */
export interface Photo {
  src: string
  srcSet: string
  width: number
  height: number
  alt: string
  /** Solo las fotografías de terceros llevan crédito; las propias de la empresa no. */
  credit?: PhotoCredit
}

export interface PhotoCredit {
  author: string
  license: string
  /** Ausente en obras de dominio público. */
  licenseUrl?: string
  sourceUrl: string
}

export interface SectionHeading {
  title: string
  description: string
}

export interface System {
  id: string
  name: string
  description: string
  applications: string[]
  mainBenefit: string
  image: Photo
  whatsappMessage: string
  active: boolean
}

export interface Service {
  id: string
  title: string
  description: string
  benefits: string[]
  icon: LucideIcon
  cta: { label: string; whatsappMessage: string }
  active: boolean
}

export interface Feature {
  id: string
  title: string
  description: string
  icon: LucideIcon
}

export interface IndustrialContent {
  heading: SectionHeading
  image: Photo
  solutionsTitle: string
  solutions: Feature[]
  benefitsTitle: string
  benefits: Feature[]
  cta: { title: string; description: string; label: string; whatsappMessage: string }
}

export interface AboutContent {
  heading: SectionHeading
  photos: { main: Photo; secondary: Photo }
  blocks: Feature[]
  valuesTitle: string
  values: Feature[]
  audiencesTitle: string
  audiences: Feature[]
  coverage: { title: string; description: string }
}
