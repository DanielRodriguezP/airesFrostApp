import { ArrowUpRight, Check } from 'lucide-react'
import { buildWhatsAppUrl } from '../../lib/whatsapp'
import type { Service } from '../../types'

interface ServiceCardProps {
  service: Service
  /** Posición en el listado (se muestra como 01, 02, …). */
  position: number
}

/** Celda del panel de servicios: sin fotografía, el icono es el identificador visual. */
export function ServiceCard({ service, position }: ServiceCardProps) {
  const { title, description, benefits, icon: Icon, cta } = service

  return (
    <article className="group relative flex h-full flex-col bg-white p-6 transition-colors duration-300 hover:bg-brand-50/60 sm:p-7">
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-brand-600 transition-transform duration-300 group-focus-within:scale-y-100 group-hover:scale-y-100"
      />
      <div className="flex items-start justify-between gap-4">
        <span className="grid size-14 place-items-center rounded-2xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white">
          <Icon className="size-7" strokeWidth={1.75} aria-hidden="true" />
        </span>
        <span aria-hidden="true" className="text-3xl font-extrabold text-slate-200 tabular-nums">
          {String(position).padStart(2, '0')}
        </span>
      </div>

      <h3 className="mt-5 text-lg font-bold text-ink">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>

      <ul className="mt-4 mb-4 space-y-2" aria-label={`Beneficios de ${title.toLowerCase()}`}>
        {benefits.map((benefit) => (
          <li key={benefit} className="flex items-start gap-2 text-sm text-slate-700">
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
        className="mt-auto inline-flex min-h-11 w-fit items-center gap-1.5 rounded-lg text-sm font-semibold text-brand-700 hover:text-brand-800"
      >
        {cta.label}
        <ArrowUpRight
          className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </a>
    </article>
  )
}
