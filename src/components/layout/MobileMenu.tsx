import { MapPin } from 'lucide-react'
import { company } from '../../data/company'
import { buildWhatsAppUrl } from '../../lib/whatsapp'
import type { NavItem, SectionId } from '../../types'
import { Button } from '../ui/Button'
import { WhatsAppIcon } from '../ui/BrandIcons'
import { Navigation } from './Navigation'

interface MobileMenuProps {
  id: string
  open: boolean
  items: NavItem[]
  activeId: SectionId | null
  onClose: () => void
}

/** Panel desplegable para pantallas < lg. Se controla desde el Header. */
export function MobileMenu({ id, open, items, activeId, onClose }: MobileMenuProps) {
  return (
    <>
      {/* Fondo: cierra el menú al tocar fuera. Es decorativo para lectores de pantalla. */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 top-16 z-30 bg-ink/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      <nav
        id={id}
        aria-label="Menú principal"
        inert={!open}
        className={`absolute inset-x-0 top-full z-40 max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-slate-100 bg-white shadow-lift transition duration-300 ease-out lg:hidden ${
          open ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-2 opacity-0'
        }`}
      >
        <div className="px-4 pt-4 pb-6 sm:px-6">
          <Navigation items={items} activeId={activeId} layout="mobile" onNavigate={onClose} />

          <div className="mt-6 space-y-4 border-t border-slate-100 pt-6">
            <Button
              href={buildWhatsAppUrl()}
              external
              variant="whatsapp"
              size="lg"
              fullWidth
              icon={<WhatsAppIcon size={20} />}
              onClick={onClose}
            >
              Escríbenos por WhatsApp
            </Button>
            <p className="flex items-center justify-center gap-1.5 text-sm text-muted">
              <MapPin className="size-4" aria-hidden="true" />
              {company.location}
            </p>
          </div>
        </div>
      </nav>
    </>
  )
}
