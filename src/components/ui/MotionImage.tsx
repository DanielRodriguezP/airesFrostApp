import { useEffect, useRef } from 'react'
import { observeParallax } from '../../lib/parallax'
import type { Photo } from '../../types'

type ImageMotion = 'parallax' | 'drift' | 'none'

interface MotionImageProps {
  photo: Photo
  sizes: string
  /**
   * `parallax`: la imagen se desplaza más despacio que la página al hacer scroll.
   * `drift`: paneo lento continuo (para imágenes grandes e independientes del scroll).
   */
  motion?: ImageMotion
  eager?: boolean
  /** Clases del marco (proporción, bordes redondeados, fondo). */
  className?: string
  /** Clases extra de la imagen (p. ej. zoom al pasar el cursor sobre un `group`). */
  imageClassName?: string
  imagePosition?: string
}

const motionClasses: Record<ImageMotion, string> = {
  // El escalado deja margen para el desplazamiento sin mostrar bordes vacíos.
  parallax:
    'scale-[1.16] [translate:0_var(--py,0px)] transition-[scale] duration-700 ease-out will-change-transform motion-reduce:scale-100',
  drift: 'motion-safe:animate-drift will-change-transform',
  none: '',
}

/** Marco recortado con una fotografía que se mueve con sutileza. */
export function MotionImage({
  photo,
  sizes,
  motion = 'none',
  eager = false,
  className = '',
  imageClassName = '',
  imagePosition = 'object-center',
}: MotionImageProps) {
  const frame = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (motion !== 'parallax' || !frame.current) return
    return observeParallax(frame.current)
  }, [motion])

  return (
    <div ref={frame} className={`overflow-hidden ${className}`}>
      <img
        src={photo.src}
        srcSet={photo.srcSet}
        sizes={sizes}
        width={photo.width}
        height={photo.height}
        alt={photo.alt}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
        decoding="async"
        className={`size-full object-cover ${imagePosition} ${motionClasses[motion]} ${imageClassName}`}
      />
    </div>
  )
}
