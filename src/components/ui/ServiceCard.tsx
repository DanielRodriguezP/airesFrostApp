import { Check } from 'lucide-react'
import { buildWhatsAppUrl } from '../../lib/whatsapp'
import type { Service } from '../../types'

interface ServiceCardProps {
  service: Service
}

/** Celda del panel de servicios: sin fotografía, el icono es el identificador visual. */
export function ServiceCard({ service }: ServiceCardProps) {
  const { title, description, benefits, icon: Icon, cta } = service

  return (
    <article className="group relative flex h-full flex-col bg-white p-6 transition-colors duration-300 hover:bg-brand-50 sm:p-8">
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-1.5 origin-top scale-y-0 bg-brand-500 transition-transform duration-300 group-focus-within:scale-y-100 group-hover:scale-y-100"
      />
      <span className="grid size-14 place-items-center rounded-full bg-brand-50 text-brand-600 ring-1 ring-brand-100 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white group-hover:ring-brand-600">
        <Icon className="size-7" strokeWidth={1.75} aria-hidden="true" />
      </span>

      <h3 className="mt-5 text-xl leading-snug text-ink">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>

      <ul className="mt-4 mb-5 space-y-2" aria-label={`Beneficios de ${title.toLowerCase()}`}>
        {benefits.map((benefit) => (
          <li key={benefit} className="flex items-start gap-2 text-sm text-ink">
            <Check className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden="true" />
            {benefit}
          </li>
        ))}
      </ul>

      <a
        href={buildWhatsAppUrl({ text: cta.whatsappMessage })}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${cta.label} por WhatsApp (se abre en una nueva pestaña)`}
        className="mt-auto inline-flex min-h-11 w-fit items-center rounded-full text-sm font-semibold text-brand-700 underline decoration-brand-300 decoration-2 underline-offset-4 transition-colors hover:text-brand-800 hover:decoration-brand-600"
      >
        {cta.label}
      </a>
    </article>
  )
}
