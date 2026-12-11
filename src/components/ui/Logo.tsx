import logo from '../../assets/images/logo-header.jpg'

interface LogoProps {
  /** `dark` para fondos claros (header); `light` para fondos oscuros (footer). */
  tone?: 'dark' | 'light'
}

/**
 * Logotipo oficial (logo.jpeg, recortado sin márgenes y optimizado).
 * El archivo tiene fondo blanco: sobre fondos oscuros se muestra dentro de una pastilla blanca.
 */
export function Logo({ tone = 'dark' }: LogoProps) {
  const image = (
    <img src={logo} alt="Aires Frost" width={720} height={348} className="h-12 w-auto mix-blend-multiply lg:h-14" />
  )

  if (tone === 'dark') return image

  return <span className="inline-block rounded-2xl bg-white p-2.5 shadow-soft">{image}</span>
}
