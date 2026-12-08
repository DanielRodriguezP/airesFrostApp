import { ArrowLeftRight, ClipboardCheck, Hammer, MessagesSquare, ScanSearch, Wrench } from 'lucide-react'
import type { SectionHeading, Service } from '../types'

/** Textos de la sección Servicios (contenido demostrativo, editable). */
export const servicesHeading: SectionHeading = {
  eyebrow: 'Servicios',
  title: 'Acompañamiento técnico para tu equipo',
  description:
    'Desde la elección del sistema hasta su mantenimiento: cuéntanos qué necesitas y revisamos las condiciones de tu espacio.',
}

export const servicesCta = {
  title: '¿No sabes qué servicio necesitas?',
  description: 'Describe tu caso y te orientamos.',
  label: 'Escribir a un asesor',
}

/** Catálogo demostrativo: pendiente de validación por el propietario. */
export const services: Service[] = [
  {
    id: 'instalacion',
    title: 'Instalación de aire acondicionado',
    description: 'Instalación de equipos residenciales, comerciales y empresariales.',
    benefits: ['Ubicación definida según el espacio', 'Pruebas de funcionamiento al finalizar'],
    icon: Wrench,
    cta: {
      label: 'Solicitar instalación',
      whatsappMessage: 'Hola, Aires Frost. Quisiera solicitar la instalación de un equipo de aire acondicionado.',
    },
    active: true,
  },
  {
    id: 'mantenimiento-preventivo',
    title: 'Mantenimiento preventivo',
    description: 'Limpieza, inspección y revisión periódica de los sistemas.',
    benefits: ['Ayuda a anticipar fallas', 'Favorece el rendimiento del equipo'],
    icon: ClipboardCheck,
    cta: {
      label: 'Programar mantenimiento',
      whatsappMessage: 'Hola, Aires Frost. Necesito solicitar un mantenimiento preventivo.',
    },
    active: true,
  },
  {
    id: 'mantenimiento-correctivo',
    title: 'Mantenimiento correctivo',
    description: 'Diagnóstico y reparación de fallas en equipos de climatización.',
    benefits: ['Identificación del origen de la falla', 'Explicación de la reparación requerida'],
    icon: Hammer,
    cta: {
      label: 'Reportar una falla',
      whatsappMessage: 'Hola, Aires Frost. Mi aire acondicionado presenta una falla y necesito un mantenimiento correctivo.',
    },
    active: true,
  },
  {
    id: 'asesoria-tecnica',
    title: 'Asesoría técnica',
    description: 'Orientación para elegir equipos y soluciones según las características de cada espacio.',
    benefits: ['Capacidad acorde al área y su uso', 'Comparación de alternativas'],
    icon: MessagesSquare,
    cta: {
      label: 'Pedir asesoría',
      whatsappMessage: 'Hola, Aires Frost. Quisiera recibir asesoría técnica para elegir un sistema de aire acondicionado.',
    },
    active: true,
  },
  {
    id: 'diagnostico',
    title: 'Diagnóstico de equipos',
    description: 'Evaluación del funcionamiento de los sistemas y detección de posibles problemas.',
    benefits: ['Conoces el estado real del equipo', 'Base para decidir reparar o reemplazar'],
    icon: ScanSearch,
    cta: {
      label: 'Solicitar diagnóstico',
      whatsappMessage: 'Hola, Aires Frost. Quisiera solicitar un diagnóstico para mi equipo de aire acondicionado.',
    },
    active: true,
  },
  {
    id: 'traslado',
    title: 'Desinstalación y traslado',
    description: 'Desmontaje y traslado de equipos cuando las condiciones técnicas lo permitan.',
    benefits: ['Revisión previa de viabilidad', 'Manejo cuidadoso de las unidades'],
    icon: ArrowLeftRight,
    cta: {
      label: 'Consultar traslado',
      whatsappMessage: 'Hola, Aires Frost. Necesito información sobre la desinstalación y traslado de un aire acondicionado.',
    },
    active: true,
  },
]
