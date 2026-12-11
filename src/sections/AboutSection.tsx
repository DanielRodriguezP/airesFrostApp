import { MapPin } from 'lucide-react'
import { Container } from '../components/ui/Container'
import { MotionImage } from '../components/ui/MotionImage'
import { SectionTitle } from '../components/ui/SectionTitle'
import { aboutContent } from '../data/about'

const photoSizes = '(min-width: 1024px) 560px, 100vw'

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
                  <span className="grid size-12 place-items-center rounded-full bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-3 text-lg text-ink">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{description}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Dos fotografías superpuestas que flotan a distinto ritmo y se desplazan con el scroll. */}
          <div className="pb-14 sm:pb-20">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute inset-0 -translate-x-3 -translate-y-3 rounded-tl-[4rem] rounded-br-[4rem] rounded-tr-3xl rounded-bl-3xl bg-brand-100 sm:w-11/12"
              />
              <div className="relative motion-safe:animate-float sm:w-11/12">
                <MotionImage
                  photo={photos.main}
                  motion="parallax"
                  sizes={photoSizes}
                  className="aspect-[4/3] rounded-tl-[4rem] rounded-br-[4rem] rounded-tr-3xl rounded-bl-3xl bg-surface shadow-lift"
                />
              </div>
              <div className="absolute right-0 -bottom-14 w-3/5 motion-safe:animate-float-slow sm:-bottom-20">
                <MotionImage
                  photo={photos.secondary}
                  motion="parallax"
                  sizes={photoSizes}
                  className="aspect-[4/3] rounded-3xl bg-surface shadow-lift ring-4 ring-white"
                />
              </div>
            </div>
          </div>
        </div>

        <h3 className="mt-16 text-2xl text-ink sm:text-3xl">{valuesTitle}</h3>
        <ul className="mt-6 grid gap-4 min-[480px]:grid-cols-2 lg:grid-cols-4">
          {values.map(({ id, title, description, icon: Icon }) => (
            <li key={id} className="rounded-3xl bg-surface p-5">
              <Icon className="size-6 text-brand-600" aria-hidden="true" />
              <h4 className="mt-3 text-base text-ink">{title}</h4>
              <p className="mt-1 text-sm text-muted">{description}</p>
            </li>
          ))}
        </ul>

        <div className="mt-12 grid gap-8 rounded-[2rem] bg-brand-600 p-6 text-white sm:p-8 lg:grid-cols-3 lg:items-center">
          <div className="lg:col-span-2">
            <h3 className="text-2xl">{audiencesTitle}</h3>
            <ul className="mt-5 grid gap-5 sm:grid-cols-3">
              {audiences.map(({ id, title, description, icon: Icon }) => (
                <li key={id}>
                  <Icon className="size-7" strokeWidth={1.75} aria-hidden="true" />
                  <h4 className="mt-2 text-lg">{title}</h4>
                  <p className="mt-1 text-sm text-white/85">{description}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-white/25 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <p className="flex items-start gap-2 font-display text-lg font-semibold">
              <MapPin className="mt-1 size-5 shrink-0" aria-hidden="true" />
              {coverage.title}
            </p>
            <p className="mt-2 text-sm text-white/85">{coverage.description}</p>
          </div>
        </div>
      </Container>
    </section>
  )
}
