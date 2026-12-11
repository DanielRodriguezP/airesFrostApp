import type { NavItem, SectionId } from '../../types'

interface NavigationProps {
  items: NavItem[]
  activeId: SectionId | null
  /** `desktop`: fila horizontal; `mobile`: lista vertical con objetivos táctiles amplios. */
  layout: 'desktop' | 'mobile'
  onNavigate?: () => void
}

export function Navigation({ items, activeId, layout, onNavigate }: NavigationProps) {
  const isDesktop = layout === 'desktop'

  return (
    <ul className={isDesktop ? 'flex items-center gap-1' : 'flex flex-col gap-1'}>
      {items.map((item) => {
        const isActive = item.id === activeId
        return (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={onNavigate}
              aria-current={isActive ? 'location' : undefined}
              className={
                isDesktop
                  ? `relative rounded-full px-2 py-2 whitespace-nowrap xl:px-3 text-sm font-medium transition-colors after:absolute after:inset-x-2 xl:after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:origin-left after:rounded-full after:bg-brand-500 after:transition-transform after:duration-300 hover:text-brand-700 ${
                      isActive ? 'text-brand-700 after:scale-x-100' : 'text-ink/75 after:scale-x-0'
                    }`
                  : `flex min-h-12 items-center rounded-full px-5 text-base font-medium transition-colors ${
                      isActive ? 'bg-brand-50 text-brand-700' : 'text-ink hover:bg-surface'
                    }`
              }
            >
              {item.label}
            </a>
          </li>
        )
      })}
    </ul>
  )
}
