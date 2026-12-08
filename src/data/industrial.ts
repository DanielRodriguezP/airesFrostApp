import { Building, ClipboardList, Fan, Gauge, Layers, Network, ThermometerSnowflake, Warehouse, Wind, Wrench } from 'lucide-react'
import { industrialPhoto } from './photos'
import type { IndustrialContent } from '../types'

/** Contenido de la sección Industrial (demostrativo, editable). */
export const industrialContent: IndustrialContent = {
  heading: {
    eyebrow: 'Industria y gran superficie',
    title: 'Ingeniería de clima para operaciones exigentes',
    description:
      'Planteamos soluciones de climatización, ventilación y extracción para empresas, industrias y proyectos comerciales, a partir de las condiciones de cada instalación.',
  },
  image: industrialPhoto,
  solutionsTitle: 'Soluciones para tu proyecto',
  solutions: [
    {
      id: 'climatizacion-industrial',
      title: 'Climatización industrial',
      description: 'Control de temperatura en plantas, talleres y áreas de proceso con altas cargas térmicas.',
      icon: ThermometerSnowflake,
    },
    {
      id: 'sistemas-centrales',
      title: 'Sistemas centrales',
      description: 'Aire acondicionado centralizado para atender varias áreas desde una misma infraestructura.',
      icon: Network,
    },
    {
      id: 'hvac-comercial',
      title: 'Soluciones HVAC comerciales',
      description: 'Calefacción, ventilación y aire acondicionado para oficinas, locales y edificios.',
      icon: Building,
    },
    {
      id: 'ventilacion',
      title: 'Ventilación industrial',
      description: 'Renovación y circulación de aire para mejorar las condiciones de trabajo.',
      icon: Wind,
    },
    {
      id: 'extraccion',
      title: 'Extracción de aire',
      description: 'Evacuación de calor, vapores y aire viciado desde los puntos donde se generan.',
      icon: Fan,
    },
    {
      id: 'grandes-superficies',
      title: 'Grandes superficies',
      description: 'Proyectos de climatización para bodegas, centros comerciales y espacios de gran volumen.',
      icon: Warehouse,
    },
  ],
  benefitsTitle: 'Cómo abordamos cada proyecto',
  benefits: [
    { id: 'levantamiento', title: 'Evaluación del sitio', description: 'Partimos del área, el uso y las fuentes de calor.', icon: ClipboardList },
    { id: 'dimensionamiento', title: 'Capacidad acorde', description: 'Selección de equipos según la carga térmica.', icon: Gauge },
    { id: 'integracion', title: 'Solución integrada', description: 'Clima, ventilación y extracción pensados en conjunto.', icon: Layers },
    { id: 'mantenimiento', title: 'Pensado para mantener', description: 'Acceso a los equipos para su revisión periódica.', icon: Wrench },
  ],
  cta: {
    title: '¿Tienes un proyecto en Medellín o Antioquia?',
    description: 'Cuéntanos el tipo de instalación, el área aproximada y lo que necesitas controlar.',
    label: 'Solicitar asesoría para mi proyecto',
    whatsappMessage: 'Hola, Aires Frost. Quisiera recibir asesoría para un proyecto de climatización industrial.',
  },
}
