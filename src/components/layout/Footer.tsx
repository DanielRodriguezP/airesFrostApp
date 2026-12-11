import { Clock, Mail, MapPin, Phone, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { company } from '../../data/company'
import { navigation } from '../../data/navigation'
import { buildWhatsAppUrl } from '../../lib/whatsapp'
import { WhatsAppIcon } from '../ui/BrandIcons'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { Logo } from '../ui/Logo'
import { WaveDivider } from '../ui/WaveDivider'

interface ContactItem {
  key: string
  icon: LucideIcon | typeof WhatsAppIcon
  label: string
  value: string
  href?: string
  external?: boolean
}

/** Solo se muestran los datos confirmados (los `null` de company.ts se omiten). */
function getContactItems(): ContactItem[] {
  const items: (ContactItem | null)[] = [
    {
      key: 'whatsapp',
      icon: WhatsAppIcon,
      label: 'WhatsApp',
      value: company.phone ?? `+${company.whatsapp}`,
      href: buildWhatsAppUrl(),
      external: true,
    },
    company.phone
      ? { key: 'phone', icon: Phone, label: 'Teléfono', value: company.phone, href: `tel:${company.phone.replace(/[^\d+]/g, '')}` }
      : null,
    company.email
      ? { key: 'email', icon: Mail, label: 'Correo', value: company.email, href: `mailto:${company.email}` }
      : null,
    company.address ? { key: 'address', icon: MapPin, label: 'Dirección', value: company.address } : null,
    company.businessHours ? { key: 'hours', icon: Clock, label: 'Horario', value: company.businessHours } : null,
    ]
  return items.filter((item): item is ContactItem => item !== null)
}

function FooterHeading({ children }: { children: ReactNode }) {
  return <h2 className="text-lg text-white">{children}</h2>
}

export function Footer() {
  const year = new Date().getFullYear()
  const contactItems = getContactItems()

  return (
    <footer className="on-dark relative bg-ink text-white/80">
      {/* Las ondas del logotipo cierran la página; el color es el del pie. */}
      <div aria-hidden="true" className="relative">
        <div className="absolute inset-x-0 bottom-0 h-0">
          <WaveDivider className="text-ink" backClassName="text-brand-600" />
        </div>
      </div>

      <Container className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-16">
        {/* Marca */}
        <div className="sm:col-span-2 lg:col-span-5">
          <Logo tone="light" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">{company.description}</p>
          <p className="mt-4 flex items-center gap-2 text-sm text-white/80">
            <MapPin className="size-4 shrink-0 text-brand-400" aria-hidden="true" />
            Cobertura: {company.location}
          </p>
          <div className="mt-6">
            <Button href={buildWhatsAppUrl()} external variant="whatsapp" icon={<WhatsAppIcon size={18} />}>
              Solicitar asesoría
            </Button>
          </div>
        </div>

        {/* Navegación */}
        <nav aria-label="Enlaces del pie de página" className="lg:col-span-3">
          <FooterHeading>Navegación</FooterHeading>
          <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 text-sm sm:grid-cols-1">
            {navigation.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="rounded transition-colors hover:text-white">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contacto */}
        <div className="lg:col-span-4">
          <FooterHeading>Contacto</FooterHeading>
          <ul className="mt-5 space-y-4 text-sm">
            {contactItems.map(({ key, icon: Icon, label, value, href, external }) => (
              <li key={key} className="flex items-start gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/5 text-brand-400 ring-1 ring-white/15">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-white/60">{label}</span>
                  {href ? (
                    <a
                      href={href}
                      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                      className="rounded break-words text-white/90 transition-colors hover:text-white"
                    >
                      {value}
                    </a>
                  ) : (
                    <span className="text-white/90">{value}</span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/15">
        {/* pb extra en móvil para que el botón flotante de WhatsApp no tape el texto. */}
        <Container className="flex flex-col gap-2 pt-6 pb-24 text-xs text-white/60 sm:pb-6 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {company.name}. Todos los derechos reservados.
          </p>
          <p>Aire acondicionado en Medellín y Antioquia</p>
        </Container>
      </div>
    </footer>
  )
}
