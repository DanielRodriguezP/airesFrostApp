import type { WhatsAppContext } from '../types'

/** Mensajes predefinidos (contenido demostrativo, editable). */
export const whatsappMessages: Record<WhatsAppContext, string> = {
  general: 'Hola, Aires Frost. Me gustaría recibir información sobre sus soluciones de aire acondicionado.',
  installation: 'Hola, Aires Frost. Estoy interesado en la instalación de un equipo de aire acondicionado.',
  maintenance: 'Hola, Aires Frost. Quisiera solicitar un servicio de mantenimiento para mi aire acondicionado.',
  systems: 'Hola, Aires Frost. Quisiera asesoría sobre qué sistema de aire acondicionado me conviene.',
  industrial: 'Hola, Aires Frost. Quisiera solicitar asesoría para un proyecto de climatización industrial.',
}
