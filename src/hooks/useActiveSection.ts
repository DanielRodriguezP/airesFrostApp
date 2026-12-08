import { useEffect, useState } from 'react'

/**
 * Devuelve el id de la sección visible en la zona superior del viewport,
 * para resaltar el enlace activo del menú.
 */
export function useActiveSection<T extends string>(ids: readonly T[]): T | null {
  const [active, setActive] = useState<T | null>(null)

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible) setActive(visible.target.id as T)
      },
      // Franja horizontal estrecha a ~30 % de la altura de la ventana.
      { rootMargin: '-30% 0px -69% 0px' },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [ids])

  return active
}
