import { CircleCheck, MapPin, ShieldCheck } from 'lucide-react'
import { WhatsAppIcon } from '../components/ui/BrandIcons'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { MotionImage } from '../components/ui/MotionImage'
import { WaveDivider } from '../components/ui/WaveDivider'
import { heroContent } from '../data/hero'
import { buildWhatsAppUrl } from '../lib/whatsapp'

/** Esquinas opuestas muy redondeadas: la forma recuerda a una hoja o a una ráfaga de aire. */
const photoShape = 'rounded-tl-[4.5rem] rounded-br-[4.5rem] rounded-tr-3xl rounded-bl-3xl'

export function HeroSection() {
  const { eyebrow, title, titleHighlight, subtitle, primaryCta, secondaryCta, segments, highlights, image, imageBadge } =
    heroContent

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-white pt-28 pb-28 sm:pt-32 sm:pb-32 lg:pt-36 lg:pb-36"
    >
      <Container className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10 xl:gap-16">
        <div className="motion-safe:animate-fade-up lg:col-span-6">
          <p className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-800 ring-1 ring-brand-100">
            <MapPin className="size-4" aria-hidden="true" />
            {eyebrow}
          </p>

          <h1 id="hero-title" className="mt-6 text-[2.6rem] leading-[1.04] text-balance text-ink min-[400px]:text-5xl sm:text-6xl xl:text-[4.25rem]">
            {title} <span className="block">{titleHighlight}</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-pretty text-muted sm:text-lg">{subtitle}</p>

          <div className="mt-8 flex flex-col gap-3 min-[480px]:flex-row">
            <Button
              href={buildWhatsAppUrl({ context: primaryCta.whatsappContext })}
              external
              size="lg"
              icon={<WhatsAppIcon size={20} />}
            >
              {primaryCta.label}
            </Button>
            <Button href={`#${secondaryCta.target}`} variant="secondary" size="lg">
              {secondaryCta.label}
            </Button>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2" aria-label="Lo que ofrecemos">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm font-medium text-ink">
                <CircleCheck className="size-5 text-brand-600" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-10 border-t border-ink/10 pt-6">
            <p className="text-sm font-semibold text-muted">Soluciones para</p>
            <ul className="mt-3 grid grid-cols-3 gap-2 sm:flex sm:gap-3">
              {segments.map(({ label, icon: Icon }) => (
                <li
                  key={label}
                  className="flex flex-col items-center gap-1.5 rounded-2xl bg-surface px-3 py-3 text-center text-sm font-semibold text-ink sm:flex-row sm:rounded-full sm:px-5 sm:py-2.5"
                >
                  <Icon className="size-5 text-brand-600" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative motion-safe:animate-fade-up motion-safe:[animation-delay:150ms] lg:col-span-6">
          {/* Bloque de color desplazado detrás de la fotografía. */}
          <div
            aria-hidden="true"
            className={`absolute inset-0 translate-x-3 translate-y-3 bg-brand-500 sm:translate-x-5 sm:translate-y-5 ${photoShape}`}
          />
          <MotionImage
            photo={image}
            eager
            motion="drift"
            sizes="(min-width: 1280px) 600px, (min-width: 1024px) 50vw, 100vw"
            imagePosition="object-[50%_30%]"
            className={`relative aspect-[4/3] bg-surface shadow-lift motion-safe:animate-reveal sm:aspect-[16/11] lg:aspect-[4/5] ${photoShape}`}
          />

          <div className="relative mx-4 -mt-10 flex items-start gap-4 rounded-3xl bg-white p-4 shadow-lift ring-1 ring-ink/5 motion-safe:animate-float sm:absolute sm:bottom-6 sm:-left-2 sm:mx-0 sm:mt-0 sm:max-w-xs lg:-left-8">
            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600">
              <ShieldCheck className="size-6" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-lg font-semibold text-ink">{imageBadge.title}</p>
              <p className="mt-0.5 text-sm leading-snug text-muted">{imageBadge.description}</p>
            </div>
          </div>
        </div>
      </Container>

      <WaveDivider className="text-surface" />
    </section>
  )
}
