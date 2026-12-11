/**
 * Desplazamiento suave de las imágenes mientras se hace scroll (parallax).
 *
 * Un solo listener y un solo requestAnimationFrame atienden a todas las imágenes
 * visibles; las que están fuera de pantalla no cuestan nada. Escribe la variable
 * CSS `--py` en el marco de cada imagen, que la usa con la propiedad `translate`.
 * Si la persona pidió reducir el movimiento, no se activa.
 */

const visible = new Map<HTMLElement, number>()
let frame = 0
let listening = false

function update() {
  frame = 0
  const viewport = window.innerHeight

  visible.forEach((strength, element) => {
    const rect = element.getBoundingClientRect()
    // +1 cuando el marco entra por abajo, 0 centrado en pantalla, -1 cuando sale por arriba.
    const progress = (rect.top + rect.height / 2 - viewport / 2) / (viewport / 2 + rect.height / 2)
    const clamped = Math.max(-1, Math.min(1, progress))
    element.style.setProperty('--py', `${(-clamped * rect.height * strength).toFixed(1)}px`)
  })
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(update)
}

function toggleListeners() {
  const shouldListen = visible.size > 0
  if (shouldListen === listening) return
  listening = shouldListen
  const method = shouldListen ? 'addEventListener' : 'removeEventListener'
  window[method]('scroll', schedule, { passive: true })
  window[method]('resize', schedule)
}

let observer: IntersectionObserver | null = null

function getObserver(): IntersectionObserver {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const element = entry.target as HTMLElement
        if (entry.isIntersecting) visible.set(element, Number(element.dataset.parallax) || 0.07)
        else visible.delete(element)
      }
      toggleListeners()
      schedule()
    },
    { rootMargin: '15% 0px' },
  )
  return observer
}

/** Empieza a mover la imagen de `element`; devuelve la función que lo detiene. */
export function observeParallax(element: HTMLElement, strength = 0.07): () => void {
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return () => {}
  }

  element.dataset.parallax = String(strength)
  const io = getObserver()
  io.observe(element)

  return () => {
    io.unobserve(element)
    visible.delete(element)
    element.style.removeProperty('--py')
    toggleListeners()
  }
}
