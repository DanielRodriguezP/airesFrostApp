import { Sparkles } from 'lucide-react'
import { buildWhatsAppUrl } from '../../lib/whatsapp'
import type { System } from '../../types'
import { WhatsAppIcon } from './BrandIcons'
import { Button } from './Button'

interface SystemCardProps {
  system: System
}

export function SystemCard({ system }: SystemCardProps) {
  const { name, description, applications, mainBenefit, image, whatsappMessage } = system

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-slate-200/70 transition duration-300 hover:-translate-y-1 hover:shadow-lift hover:ring-brand-200">
      <div className="aspect-[4/3] overflow-hidden bg-slate-200">
        <img
          src={image.src}
          srcSet={image.srcSet}
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          width={image.width}
          height={image.height}
          alt={image.alt}
          loading="lazy"
          decoding="async"
          className="size-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-xl font-bold text-ink">{name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>

        <p className="mt-5 text-xs font-semibold tracking-wider text-muted uppercase">Aplicaciones</p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {applications.map((application) => (
            <li key={application} className="rounded-full bg-surface px-3 py-1 text-xs font-medium text-slate-700">
              {application}
            </li>
          ))}
        </ul>

        <p className="mt-5 mb-6 flex items-start gap-2.5 rounded-xl bg-brand-50 p-3 text-sm font-medium text-brand-800">
          <Sparkles className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden="true" />
          <span>
            <span className="sr-only">Beneficio principal: </span>
            {mainBenefit}
          </span>
        </p>

        <div className="mt-auto">
          <Button
            href={buildWhatsAppUrl({ text: whatsappMessage })}
            external
            fullWidth
            icon={<WhatsAppIcon size={18} />}
            aria-label={`Solicitar información sobre ${name} por WhatsApp (se abre en una nueva pestaña)`}
          >
            Solicitar información
          </Button>
        </div>
      </div>
    </article>
  )
}
