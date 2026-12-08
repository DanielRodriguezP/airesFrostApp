import { company } from '../data/company'
import { whatsappMessages } from '../data/whatsappMessages'
import type { WhatsAppContext } from '../types'

/**
 * Construye un enlace https://wa.me/NUMERO?text=MENSAJE_CODIFICADO.
 * Acepta un contexto predefinido o un mensaje personalizado.
 */
export function buildWhatsAppUrl(
  message: { context: WhatsAppContext } | { text: string } = { context: 'general' },
): string {
  const text = 'text' in message ? message.text : whatsappMessages[message.context]
  return `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`
}
