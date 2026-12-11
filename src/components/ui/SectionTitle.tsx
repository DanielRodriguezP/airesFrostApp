import type { SectionHeading } from '../../types'

interface SectionTitleProps extends SectionHeading {
  /** id del <h2>, para `aria-labelledby` en la sección. */
  id: string
  /** `light` para secciones de fondo oscuro. */
  tone?: 'dark' | 'light'
  align?: 'left' | 'center'
}

export function SectionTitle({ id, title, description, tone = 'dark', align = 'left' }: SectionTitleProps) {
  const isDark = tone === 'dark'

  return (
    <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <h2
        id={id}
        className={`text-3xl leading-[1.1] text-balance sm:text-4xl lg:text-[2.75rem] ${isDark ? 'text-ink' : 'text-white'}`}
      >
        {title}
      </h2>
      <p className={`mt-4 text-base leading-relaxed text-pretty sm:text-lg ${isDark ? 'text-muted' : 'text-white/75'}`}>
        {description}
      </p>
    </div>
  )
}
