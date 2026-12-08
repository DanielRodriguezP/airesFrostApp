import type { Photo } from '../../types'

interface PhotoCreditsProps {
  items: { label: string; photo: Photo }[]
  tone?: 'dark' | 'light'
}

/**
 * Atribución de las fotografías ilustrativas (requisito de las licencias CC).
 * Eliminar cuando se reemplacen por fotografías propias.
 */
export function PhotoCredits({ items, tone = 'dark' }: PhotoCreditsProps) {
  return (
    <details className={`mt-8 text-xs ${tone === 'dark' ? 'text-slate-600' : 'text-slate-400'}`}>
      <summary className="w-fit cursor-pointer rounded py-1">Fotografías ilustrativas · ver créditos</summary>
      <p className="mt-2">
        No corresponden a proyectos ni al personal de la empresa, y las marcas visibles no implican representación comercial. Imágenes
        redimensionadas y recortadas.
      </p>
      <ul className="mt-2 space-y-1">
        {items.map(({ label, photo: { credit } }) => (
          <li key={label} className="break-words">
            {label}:{' '}
            <a href={credit.sourceUrl} target="_blank" rel="noopener noreferrer" className="rounded underline">
              {credit.author}
            </a>
            ,{' '}
            <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer" className="rounded underline">
              {credit.license}
            </a>
          </li>
        ))}
      </ul>
    </details>
  )
}
