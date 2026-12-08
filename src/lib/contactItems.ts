import { Clock, Mail, MapPin, Phone, type LucideIcon } from 'lucide-react'
import { WhatsAppIcon } from '../components/ui/BrandIcons'
import { company } from '../data/company'
import { buildWhatsAppUrl } from './whatsapp'

export interface ContactItem {
  key: string
  icon: LucideIcon | typeof WhatsAppIcon
  label: string
  value: string
  href?: string
  external?: boolean
}

/** Solo se muestran los datos confirmados (los `null` de company.ts se omiten). */
export function getContactItems(): ContactItem[] {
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
