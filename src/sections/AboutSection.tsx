import { MapPin } from 'lucide-react'
import { Container } from '../components/ui/Container'
import { PhotoCredits } from '../components/ui/PhotoCredits'
import { SectionTitle } from '../components/ui/SectionTitle'
import { aboutContent } from '../data/about'
import type { Photo } from '../types'

function AboutPhoto({ photo, className }: { photo: Photo; className: string }) {
  return (
    <img
      src={photo.src}
      srcSet={photo.srcSet}
      sizes="(min-width: 1024px) 560px, 100vw"
      width={photo.width}
      height={photo.height}
      alt={photo.alt}
      loading="lazy"
      decoding="async"
      className={`rounded-3xl bg-slate-200 object-cover shadow-lift ${className}`}
    />
  )
}

export function AboutSection() {
  const { heading, photos, blocks, valuesTitle, values, audiencesTitle, audiences, coverage } = aboutContent

  return (
    <section id="nosotros" aria-labelledby="nosotros-title" className="bg-white py-20 sm:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 xl:gap-16">
          <div>
            <SectionTitle id="nosotros-title" {...heading} />
            <ul className="mt-8 grid gap-6 sm:grid-cols-2">
              {blocks.map(({ id, title, description, icon: Icon }) => (
                <li key={id}>
                  <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-600">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-3 font-bold text-ink">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{description}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Composición de dos fotografías superpuestas. */}
          <div className="pb-14 sm:pb-20">
            <div className="relative">
              <AboutPhoto photo={photos.main} className="aspect-[4/3] w-full sm:w-11/12" />
              <AboutPhoto
                photo={photos.secondary}
                className="absolute right-0 -bottom-14 aspect-[4/3] w-3/5 ring-4 ring-white sm:-bottom-20"
              />
            </div>
          </div>
        </div>

        <h3 className="mt-16 text-xl font-bold text-ink sm:text-2xl">{valuesTitle}</h3>
        <ul className="mt-6 grid gap-4 min-[480px]:grid-cols-2 lg:grid-cols-4">
          {values.map(({ id, title, description, icon: Icon }) => (
            <li key={id} className="rounded-2xl bg-surface p-5">
              <Icon className="size-6 text-brand-600" aria-hidden="true" />
              <h4 className="mt-3 font-semibold text-ink">{title}</h4>
              <p className="mt-1 text-sm text-slate-600">{description}</p>
            </li>
          ))}
        </ul>

        <div className="mt-12 grid gap-8 rounded-3xl bg-ink p-6 sm:p-8 lg:grid-cols-3 lg:items-center">
          <div className="lg:col-span-2">
            <h3 className="text-xl font-bold text-white">{audiencesTitle}</h3>
            <ul className="mt-5 grid gap-5 sm:grid-cols-3">
              {audiences.map(({ id, title, description, icon: Icon }) => (
                <li key={id}>
                  <Icon className="size-7 text-brand-300" strokeWidth={1.75} aria-hidden="true" />
                  <h4 className="mt-2 font-semibold text-white">{title}</h4>
                  <p className="mt-1 text-sm text-slate-300">{description}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-white/10 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <p className="flex items-start gap-2 font-semibold text-white">
              <MapPin className="mt-0.5 size-5 shrink-0 text-brand-300" aria-hidden="true" />
              {coverage.title}
            </p>
            <p className="mt-2 text-sm text-slate-300">{coverage.description}</p>
          </div>
        </div>

        <PhotoCredits
          items={[
            { label: 'Fotografía principal', photo: photos.main },
            { label: 'Fotografía secundaria', photo: photos.secondary },
          ]}
        />
      </Container>
    </section>
  )
}
