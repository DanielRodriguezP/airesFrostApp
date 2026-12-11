import { WhatsAppIcon } from '../components/ui/BrandIcons'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { MotionImage } from '../components/ui/MotionImage'
import { SectionTitle } from '../components/ui/SectionTitle'
import { industrialContent } from '../data/industrial'
import { buildWhatsAppUrl } from '../lib/whatsapp'

export function IndustrialSection() {
  const { heading, image, solutionsTitle, solutions, benefitsTitle, benefits, cta } = industrialContent

  return (
    <section id="industrial" aria-labelledby="industrial-title" className="on-dark relative isolate bg-ink py-20 sm:py-24">
      {/* Retícula tipo plano técnico en el azul principal */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(8_178_249/0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgb(8_178_249/0.07)_1px,transparent_1px)] bg-[size:48px_48px]"
      />

      <Container>
        {/* Fotografía de gran formato con el título superpuesto (debajo en móvil). */}
        <div className="relative overflow-hidden rounded-[2rem] ring-1 ring-white/15">
          <MotionImage
            photo={image}
            motion="drift"
            sizes="(min-width: 1280px) 1216px, 100vw"
            className="aspect-[4/3] sm:aspect-[16/9] lg:absolute lg:inset-0 lg:aspect-auto"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 hidden bg-gradient-to-r from-ink via-ink/85 to-ink/10 lg:block"
          />
          <div className="relative bg-ink-light p-6 sm:p-8 lg:flex lg:min-h-[30rem] lg:items-center lg:bg-transparent lg:p-14">
            <SectionTitle id="industrial-title" tone="light" {...heading} />
          </div>
        </div>

        <h3 className="mt-14 text-2xl text-white sm:text-3xl">{solutionsTitle}</h3>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map(({ id, title, description, icon: Icon }) => (
            <li
              key={id}
              className="rounded-3xl border-t-4 border-brand-500 bg-white/5 p-6 transition-colors duration-300 hover:bg-white/10"
            >
              <Icon className="size-8 text-brand-400" strokeWidth={1.5} aria-hidden="true" />
              <h4 className="mt-4 text-lg text-white">{title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-white/75">{description}</p>
            </li>
          ))}
        </ul>

        <h3 className="mt-14 text-2xl text-white sm:text-3xl">{benefitsTitle}</h3>
        <ul className="mt-6 grid gap-6 border-y border-white/15 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ id, title, description, icon: Icon }) => (
            <li key={id} className="flex items-start gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-600 text-white">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h4 className="text-base text-white">{title}</h4>
                <p className="mt-1 text-sm leading-snug text-white/75">{description}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col gap-6 rounded-[2rem] bg-brand-600 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-display text-2xl font-semibold text-white">{cta.title}</p>
            <p className="mt-2 text-white/85">{cta.description}</p>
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
      </Container>
    </section>
  )
}
