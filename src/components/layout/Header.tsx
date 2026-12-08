import { Menu, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { navigation } from '../../data/navigation'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useScrolled } from '../../hooks/useScrolled'
import { buildWhatsAppUrl } from '../../lib/whatsapp'
import { Button } from '../ui/Button'
import { WhatsAppIcon } from '../ui/BrandIcons'
import { Container } from '../ui/Container'
import { Logo } from '../ui/Logo'
import { MobileMenu } from './MobileMenu'
import { Navigation } from './Navigation'

const MOBILE_MENU_ID = 'mobile-menu'
const SECTION_IDS = navigation.map((item) => item.id)
const DESKTOP_QUERY = '(min-width: 64rem)' // Breakpoint `lg` de Tailwind.

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const scrolled = useScrolled()
  const activeId = useActiveSection(SECTION_IDS)
  const toggleRef = useRef<HTMLButtonElement>(null)

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  // Escape cierra el menú y devuelve el foco al botón; se bloquea el scroll del fondo.
  useEffect(() => {
    if (!menuOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        toggleRef.current?.focus()
      }
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  // Si la ventana pasa a tamaño escritorio con el menú abierto, se cierra.
  useEffect(() => {
    const media = window.matchMedia(DESKTOP_QUERY)
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false)
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  const elevated = scrolled || menuOpen

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        elevated
          ? 'bg-white/95 shadow-soft backdrop-blur-md'
          : 'bg-white/70 backdrop-blur-sm'
      }`}
    >
      <a
        href="#contenido"
        className="sr-only rounded-lg bg-brand-600 px-4 py-2 font-semibold text-white focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50"
      >
        Saltar al contenido
      </a>

      <Container className="flex h-16 items-center justify-between gap-4 lg:h-20">
        <a href="#inicio" aria-label="Aires Frost, ir al inicio" className="rounded-xl" onClick={closeMenu}>
          <Logo />
        </a>

        <nav aria-label="Navegación principal" className="hidden lg:block">
          <Navigation items={navigation} activeId={activeId} layout="desktop" />
        </nav>

        <div className="flex items-center gap-2">
          {/* El envoltorio controla la visibilidad: el Button siempre aplica `inline-flex`. */}
          <div className="hidden whitespace-nowrap sm:block">
            <Button href={buildWhatsAppUrl()} external variant="primary" icon={<WhatsAppIcon size={18} />}>
              Cotizar ahora
            </Button>
          </div>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls={MOBILE_MENU_ID}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="grid size-11 place-items-center rounded-xl text-ink transition-colors hover:bg-surface lg:hidden"
          >
            {menuOpen ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
          </button>
        </div>
      </Container>

      <MobileMenu
        id={MOBILE_MENU_ID}
        open={menuOpen}
        items={navigation}
        activeId={activeId}
        onClose={closeMenu}
      />
    </header>
  )
}
