import type { CompanyInfo } from '../types'

/**
 * Configuración central de la empresa.
 * Única fuente de verdad para datos de contacto: ningún componente debe
 * contener números, correos o redes escritos directamente.
 *
 * Los campos en `null` están PENDIENTES de confirmación por el propietario
 * y no se muestran en la interfaz hasta que tengan un valor real.
 */
export const company: CompanyInfo = {
  name: 'Aires Frost',
  legalName: null, // Pendiente: razón social.
  tagline: 'Soluciones de aire acondicionado',
  description:
    'Instalación, mantenimiento y asesoría en sistemas de aire acondicionado para hogares, empresas e industria.',
  location: 'Medellín y Antioquia, Colombia',
  // Formato internacional sin signos ni espacios: +57 321 751 9366
  whatsapp: '573217519366',
  phone: '+57 321 751 9366',
  email: 'airesfrost@gmail.com',
  address: null, // Pendiente: dirección física.
  businessHours: null, // Pendiente: horario de atención.
  socialNetworks: [
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@johannolbertomoreno',
      url: 'https://www.instagram.com/johannolbertomoreno/',
    },
  ],
}
