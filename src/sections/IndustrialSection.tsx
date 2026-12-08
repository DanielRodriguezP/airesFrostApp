import { WhatsAppIcon } from '../components/ui/BrandIcons'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { PhotoCredits } from '../components/ui/PhotoCredits'
import { SectionTitle } from '../components/ui/SectionTitle'
import { industrialContent } from '../data/industrial'
import { buildWhatsAppUrl } from '../lib/whatsapp'

export function IndustrialSection() {
  const { heading, image, solutionsTitle, solutions, benefitsTitle, benefits, cta } = industrialContent

  return (
    <section id="industrial" aria-labelledby="industrial-title" className="relative isolate bg-ink py-20 sm:py-24">
      {/* Retícula tipo plano técnico */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.05)_1px,transparent_1px)] bg-[size:48px_48px]"
      />

      <Container>
        {/* Fotografía de gran formato con el título superpuesto (debajo en móvil). */}
        <div className="relative overflow-hidden rounded-3xl ring-1 ring-white/10">
          <img
            src={image.src}
            srcSet={image.srcSet}
            sizes="(min-width: 1280px) 1216px, 100vw"
            width={image.width}
            height={image.height}
            alt={image.alt}
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full object-cover sm:aspect-[16/9] lg:absolute lg:inset-0 lg:aspect-auto lg:h-full"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 hidden bg-gradient-to-r from-ink via-ink/85 to-ink/20 lg:block"
          />
          <div className="relative bg-ink-light p-6 sm:p-8 lg:flex lg:min-h-[30rem] lg:items-center lg:bg-transparent lg:p-14">
            <SectionTitle id="industrial-title" tone="light" {...heading} />
          </div>
        </div>

        <h3 className="mt-14 text-xl font-bold text-white sm:text-2xl">{solutionsTitle}</h3>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map(({ id, title, description, icon: Icon }) => (
            <li
              key={id}
              className="rounded-xl border-t-2 border-brand-400 bg-white/5 p-6 transition-colors duration-300 hover:bg-white/10"
            >
              <Icon className="size-8 text-brand-300" strokeWidth={1.5} aria-hidden="true" />
              <h4 className="mt-4 font-bold text-white">{title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{description}</p>
            </li>
          ))}
        </ul>

        <h3 className="mt-14 text-xl font-bold text-white sm:text-2xl">{benefitsTitle}</h3>
        <ul className="mt-6 grid gap-6 border-y border-white/10 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ id, title, description, icon: Icon }) => (
            <li key={id} className="flex items-start gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-brand-600 text-white">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h4 className="font-semibold text-white">{title}</h4>
                <p className="mt-1 text-sm leading-snug text-slate-300">{description}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col gap-6 rounded-2xl bg-gradient-to-r from-brand-700 to-brand-600 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xl font-bold text-white sm:text-2xl">{cta.title}</p>
            <p className="mt-2 text-brand-100">{cta.description}</p>
          </div>
          <Button
            href={buildWhatsAppUrl({ text: cta.whatsappMessage })}
            external
            variant="secondary"
            size="lg"
            icon={<WhatsAppIcon size={20} />}
            className="shrink-0 py-3 text-center"
          >
            {cta.label}
          </Button>
        </div>

        <PhotoCredits tone="light" items={[{ label: 'Instalación industrial', photo: image }]} />
      </Container>
    </section>
  )
}
