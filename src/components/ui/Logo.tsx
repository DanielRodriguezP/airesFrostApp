import { Snowflake } from 'lucide-react'
import { company } from '../../data/company'

interface LogoProps {
  /** `dark` para fondos claros (header), `light` para fondos oscuros (footer). */
  tone?: 'dark' | 'light'
}

/**
 * Logotipo provisional (marca tipográfica + icono).
 * Pendiente: sustituir por el logotipo oficial cuando esté disponible.
 */
export function Logo({ tone = 'dark' }: LogoProps) {
  const isDark = tone === 'dark'

  return (
    <span className="flex items-center gap-2.5">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-soft">
        <Snowflake className="size-5" strokeWidth={2.25} aria-hidden="true" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`text-lg font-extrabold whitespace-nowrap uppercase tracking-wide ${isDark ? 'text-ink' : 'text-white'}`}
        >
          {company.name}
        </span>
        <span
          className={`mt-1 text-[0.65rem] font-medium uppercase tracking-[0.18em] ${isDark ? 'text-muted' : 'text-brand-200'}`}
        >
          Climatización
        </span>
      </span>
    </span>
  )
}
