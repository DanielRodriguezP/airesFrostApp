import { Clock, Globe, Mail, MapPin, Phone, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { company } from '../../data/company'
import { navigation } from '../../data/navigation'
import { buildWhatsAppUrl } from '../../lib/whatsapp'
import type { SocialNetwork } from '../../types'
import { InstagramIcon, WhatsAppIcon } from '../ui/BrandIcons'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { Logo } from '../ui/Logo'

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

/** Instagram tiene icono propio; el resto usa un icono genérico hasta definirse. */
function SocialIcon({ id }: { id: SocialNetwork['id'] }) {
  return id === 'instagram' ? <InstagramIcon size={20} /> : <Globe className="size-5" aria-hidden="true" />
}

function FooterHeading({ children }: { children: ReactNode }) {
  return <h2 className="text-sm font-semibold tracking-wider text-white uppercase">{children}</h2>
}

export function Footer() {
  const year = new Date().getFullYear()
  const contactItems = getContactItems()

  return (
    <footer className="relative overflow-hidden bg-ink text-slate-300">
      {/* Acento decorativo superior */}
      <div aria-hidden="true" className="h-1 bg-gradient-to-r from-brand-700 via-brand-400 to-brand-700" />

      <Container className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-16">
        {/* Marca */}
        <div className="sm:col-span-2 lg:col-span-5">
          <Logo tone="light" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">{company.description}</p>
          <p className="mt-4 flex items-center gap-2 text-sm text-slate-300">
            <MapPin className="size-4 shrink-0 text-brand-300" aria-hidden="true" />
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
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white/5 text-brand-300 ring-1 ring-white/10">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-slate-400">{label}</span>
                  {href ? (
                    <a
                      href={href}
                      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                      className="rounded break-words text-slate-200 transition-colors hover:text-white"
                    >
                      {value}
                    </a>
                  ) : (
                    <span className="text-slate-200">{value}</span>
                  )}
                </span>
              </li>
            ))}
          </ul>

          {company.socialNetworks.length > 0 && (
            <ul className="mt-6 flex gap-3" aria-label="Redes sociales">
              {company.socialNetworks.map((network) => (
                <li key={network.id}>
                  <a
                    href={network.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${network.label} ${network.handle} (se abre en una nueva pestaña)`}
                    className="grid size-11 place-items-center rounded-xl bg-white/5 text-slate-200 ring-1 ring-white/10 transition hover:bg-brand-600 hover:text-white"
                  >
                    <SocialIcon id={network.id} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Container>

      <div className="border-t border-white/10">
        {/* pb extra en móvil para que el botón flotante de WhatsApp no tape el texto. */}
        <Container className="flex flex-col gap-2 pt-6 pb-24 text-xs sm:pb-6 text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {company.name}. Todos los derechos reservados.
          </p>
          <p>Aire acondicionado en Medellín y Antioquia</p>
        </Container>
      </div>
    </footer>
  )
}
