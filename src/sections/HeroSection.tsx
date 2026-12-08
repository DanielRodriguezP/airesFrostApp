import { ArrowRight, CircleCheck, MapPin, ShieldCheck } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { WhatsAppIcon } from '../components/ui/BrandIcons'
import { Container } from '../components/ui/Container'
import { company } from '../data/company'
import { heroContent } from '../data/hero'
import { buildWhatsAppUrl } from '../lib/whatsapp'

export function HeroSection() {
  const { eyebrow, title, titleHighlight, subtitle, primaryCta, secondaryCta, segments, highlights, image, imageBadge } =
    heroContent

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24"
    >
      {/* Fondo decorativo: retícula sutil y halos de color */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(var(--color-brand-200)_1px,transparent_1px)] [mask-image:linear-gradient(to_bottom,black,transparent_70%)] bg-[size:28px_28px] opacity-50" />
        <div className="absolute -top-32 -right-32 size-[28rem] rounded-full bg-brand-200/40 blur-3xl" />
        <div className="absolute top-1/2 -left-40 size-80 rounded-full bg-sky-100/60 blur-3xl" />
      </div>

      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-16">
        {/* Columna de texto */}
        <div className="motion-safe:animate-fade-up lg:col-span-6">
          <p className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-brand-700 shadow-soft ring-1 ring-brand-100 sm:text-sm">
            <MapPin className="size-4" aria-hidden="true" />
            {eyebrow}
          </p>

          <h1
            id="hero-title"
            className="mt-6 text-4xl leading-[1.08] font-extrabold tracking-tight text-balance text-ink min-[400px]:text-[2.75rem] sm:text-5xl lg:text-[3.5rem] xl:text-6xl"
          >
            {title}{' '}
            <span className="bg-gradient-to-r from-brand-600 to-brand-400 bg-clip-text text-transparent">
              {titleHighlight}
            </span>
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
            <Button
              href={`#${secondaryCta.target}`}
              variant="secondary"
              size="lg"
              className="group"
            >
              <span className="inline-flex items-center gap-2">
                {secondaryCta.label}
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </Button>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2" aria-label="Lo que ofrecemos">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <CircleCheck className="size-4.5 text-brand-600" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-10 border-t border-slate-200/80 pt-6">
            <p className="text-xs font-semibold tracking-wider text-muted uppercase">Soluciones para</p>
            <ul className="mt-3 grid grid-cols-3 gap-2 sm:flex sm:gap-3">
              {segments.map(({ label, icon: Icon }) => (
                <li
                  key={label}
                  className="flex flex-col items-center gap-1.5 rounded-xl bg-white px-3 py-3 text-center text-sm font-semibold text-ink shadow-soft ring-1 ring-slate-100 sm:flex-row sm:px-4 sm:py-2.5"
                >
                  <Icon className="size-5 text-brand-600" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Columna de imagen */}
        <div className="relative motion-safe:animate-fade-up motion-safe:[animation-delay:150ms] lg:col-span-6">
          <div className="relative overflow-hidden rounded-3xl bg-slate-200 shadow-lift ring-1 ring-ink/5">
            <img
              src={image.src}
              srcSet={image.srcSet}
              sizes="(min-width: 1280px) 600px, (min-width: 1024px) 50vw, 100vw"
              width={image.width}
              height={image.height}
              alt={image.alt}
              fetchPriority="high"
              decoding="async"
              className="aspect-[4/3] w-full object-cover object-[35%_50%] sm:aspect-[16/11] lg:aspect-[4/5]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-ink/50 via-ink/0 to-ink/0"
            />

            <p className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-ink shadow-soft backdrop-blur">
              <MapPin className="size-3.5 text-brand-600" aria-hidden="true" />
              {company.location.replace(', Colombia', '')}
            </p>
          </div>

          {/* Tarjeta flotante */}
          <div className="relative mx-4 -mt-10 flex items-start gap-4 rounded-2xl bg-white p-4 shadow-lift ring-1 ring-slate-100 sm:absolute sm:bottom-6 sm:left-6 sm:mx-0 sm:mt-0 sm:max-w-xs lg:-left-8">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
              <ShieldCheck className="size-6" aria-hidden="true" />
            </span>
            <div>
              <p className="font-semibold text-ink">{imageBadge.title}</p>
              <p className="mt-0.5 text-sm leading-snug text-muted">{imageBadge.description}</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
