import { Wind } from 'lucide-react'
import { buildWhatsAppUrl } from '../../lib/whatsapp'
import type { System } from '../../types'
import { WhatsAppIcon } from './BrandIcons'
import { Button } from './Button'
import { MotionImage } from './MotionImage'

interface SystemCardProps {
  system: System
}

export function SystemCard({ system }: SystemCardProps) {
  const { name, description, applications, mainBenefit, image, whatsappMessage } = system

  return (
    <article className="group flex h-full flex-col rounded-[2rem] bg-white p-3 shadow-soft ring-1 ring-brand-100 transition duration-300 hover:-translate-y-1 hover:shadow-lift hover:ring-brand-300">
      {/* La fotografía se desplaza con el scroll y se acerca al pasar el cursor. */}
      <MotionImage
        photo={image}
        motion="parallax"
        sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
        className="aspect-[4/3] rounded-3xl bg-surface"
        imageClassName="group-hover:scale-[1.24]"
      />

      <div className="flex flex-1 flex-col px-3 pt-5 pb-3 sm:px-4">
        <h3 className="text-xl leading-snug text-ink">{name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>

        <p className="mt-5 text-sm font-semibold text-ink">Aplicaciones</p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {applications.map((application) => (
            <li key={application} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-800 ring-1 ring-brand-100">
              {application}
            </li>
          ))}
        </ul>

        <p className="mt-5 mb-6 flex items-start gap-2.5 border-l-4 border-brand-500 pl-3 text-sm font-medium text-ink">
          <Wind className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden="true" />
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
