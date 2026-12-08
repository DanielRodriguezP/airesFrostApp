import type { AnchorHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'whatsapp' | 'ghostLight'
type ButtonSize = 'md' | 'lg'

interface ButtonProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className'> {
  href: string
  children: ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  icon?: ReactNode
  /** Abre en una pestaña nueva con rel seguro. */
  external?: boolean
  fullWidth?: boolean
  className?: string
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-brand-600 text-white shadow-soft hover:bg-brand-700 hover:shadow-lift active:bg-brand-800',
  secondary:
    'bg-white text-ink ring-1 ring-inset ring-slate-300 hover:ring-brand-600 hover:text-brand-700 hover:bg-brand-50',
  whatsapp:
    'bg-whatsapp text-white shadow-soft hover:bg-whatsapp-dark hover:shadow-lift',
  ghostLight: 'bg-white/10 text-white ring-1 ring-inset ring-white/25 hover:bg-white/20',
}

const sizeClasses: Record<ButtonSize, string> = {
  md: 'min-h-11 px-5 text-sm',
  lg: 'min-h-12 px-6 text-base sm:min-h-13 sm:px-7',
}

/**
 * Llamada a la acción. Todas las CTAs del sitio son navegación (anclas o
 * WhatsApp), por eso el componente renderiza siempre un <a> semántico.
 */
export function Button({
  href,
  children,
  variant = 'primary',
  size = 'md',
  icon,
  external = false,
  fullWidth = false,
  className = '',
  ...rest
}: ButtonProps) {
  return (
    <a
      href={href}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 ${variantClasses[variant]} ${sizeClasses[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...rest}
    >
      {icon}
      <span>{children}</span>
    </a>
  )
}
