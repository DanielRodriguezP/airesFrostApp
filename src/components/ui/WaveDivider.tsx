interface WaveDividerProps {
  /** Color de la ola principal (clase de texto, p. ej. `text-surface`): el del fondo de la sección que sigue. */
  className?: string
  /** Ola trasera, más clara y más lenta, que da profundidad. */
  backClassName?: string
  /** Si es false la ola queda quieta. */
  animated?: boolean
}

const UNIT = 360
const SEGMENTS = 8 // 2880 unidades de ancho: dos pantallas de 1440 idénticas para un bucle continuo.

function wavePath(amplitude: number, offset: number): string {
  const segment = `c ${UNIT / 4} ${-amplitude} ${(UNIT * 3) / 4} ${amplitude} ${UNIT} 0`
  return `M0 ${offset} ${Array.from({ length: SEGMENTS }, () => segment).join(' ')} V100 H0Z`
}

const FRONT = wavePath(26, 56)
const BACK = wavePath(34, 44)

/**
 * Ondas de aire: el motivo del logotipo convertido en separador de secciones.
 * Se coloca pegado al borde inferior (o, con `bottom-full`, al superior) de una sección.
 */
export function WaveDivider({ className = 'text-white', backClassName = 'text-brand-200', animated = true }: WaveDividerProps) {
  const layer = 'absolute bottom-0 left-0 h-full w-[200%]'

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -bottom-px h-12 overflow-hidden sm:h-16 lg:h-20">
      <svg viewBox="0 0 2880 100" preserveAspectRatio="none" className={`${layer} ${backClassName} ${animated ? 'motion-safe:animate-wave-slow' : ''}`}>
        <path d={BACK} fill="currentColor" opacity="0.7" />
      </svg>
      <svg viewBox="0 0 2880 100" preserveAspectRatio="none" className={`${layer} ${className} ${animated ? 'motion-safe:animate-wave' : ''}`}>
        <path d={FRONT} fill="currentColor" />
      </svg>
      {/* Tapa la costura de 1 px que deja el borde suavizado de la ola al unirse con la sección. */}
      <div className={`absolute inset-x-0 bottom-0 h-[3px] bg-current ${className}`} />
    </div>
  )
}
