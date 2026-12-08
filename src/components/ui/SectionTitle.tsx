import type { SectionHeading } from '../../types'

interface SectionTitleProps extends SectionHeading {
  /** id del <h2>, para `aria-labelledby` en la sección. */
  id: string
  /** `light` para secciones de fondo oscuro. */
  tone?: 'dark' | 'light'
  align?: 'left' | 'center'
}

export function SectionTitle({ id, eyebrow, title, description, tone = 'dark', align = 'left' }: SectionTitleProps) {
  const isDark = tone === 'dark'

  return (
    <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p className={`text-sm font-semibold tracking-wider uppercase ${isDark ? 'text-brand-600' : 'text-brand-300'}`}>
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`mt-3 text-3xl leading-tight font-extrabold tracking-tight text-balance sm:text-4xl ${isDark ? 'text-ink' : 'text-white'}`}
      >
        {title}
      </h2>
      <p className={`mt-4 text-base leading-relaxed text-pretty sm:text-lg ${isDark ? 'text-slate-600' : 'text-slate-300'}`}>
        {description}
      </p>
    </div>
  )
}
