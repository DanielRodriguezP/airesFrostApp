import { buildWhatsAppUrl } from '../../lib/whatsapp'
import { WhatsAppIcon } from '../ui/BrandIcons'

/**
 * Botón flotante de WhatsApp, visible durante toda la navegación.
 * El número y el mensaje se toman de la configuración central (company.ts).
 */
export function WhatsAppButton() {
  return (
    <a
      href={buildWhatsAppUrl({ context: 'general' })}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp (se abre en una nueva pestaña)"
      className="group fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex items-center sm:right-6 sm:bottom-6"
    >
      {/* Tooltip de invitación: visible al pasar el cursor o con foco de teclado. */}
      <span
        aria-hidden="true"
        className="pointer-events-none mr-3 hidden translate-x-2 rounded-xl bg-white px-4 py-2.5 text-sm font-medium whitespace-nowrap text-ink opacity-0 shadow-lift ring-1 ring-slate-100 transition duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 sm:block"
      >
        ¿Hablamos? <span className="text-muted">Escríbenos</span>
      </span>

      <span className="relative grid size-14 place-items-center rounded-full bg-whatsapp text-white shadow-lift transition duration-200 group-hover:scale-105 group-hover:bg-whatsapp-dark sm:size-15">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-whatsapp motion-safe:animate-ping-soft"
        />
        <WhatsAppIcon size={30} className="relative" />
      </span>
    </a>
  )
}
