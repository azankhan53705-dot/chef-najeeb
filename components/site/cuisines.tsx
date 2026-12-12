import { Reveal, SectionHeading } from './reveal'
import { Tilt } from './fx'
import { menu } from '@/lib/content'

export function Cuisines() {
  return (
    <section id="menu" className="deck-grating relative scroll-mt-20 overflow-hidden py-24 text-ink-foreground md:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-20 size-[34rem] rounded-full bg-hull/25 blur-3xl" />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-14 px-4 md:px-8">
        <SectionHeading
          tone="dark"
          kicker="Mess menu"
          title="Eight cuisines,"
          accent="one galley."
          intro="A rotation built around the crew on board. It changes with every voyage, so nobody eats the same week twice."
        />

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {menu.map((row, i) => (
            <Reveal as="li" key={row.cuisine} delay={(i % 4) * 0.08}>
              <Tilt className="h-full" max={10}>
                <article className="group relative flex h-full min-h-60 flex-col justify-between overflow-hidden rounded-2xl border border-ink-foreground/10 bg-gradient-to-br from-ink-foreground/[0.07] to-ink-foreground/[0.02] p-6 backdrop-blur transition-colors hover:border-safety/60">
                  <span aria-hidden="true" className="absolute -bottom-6 -right-2 font-display text-[8rem] font-black leading-none text-outline text-ink-foreground/[0.07] transition-colors group-hover:text-safety/40">
                    {row.day}
                  </span>
                  <span className="relative inline-flex w-fit rounded-full bg-safety px-3 py-1 font-display text-lg font-black tracking-widest text-safety-foreground">
                    {row.day}
                  </span>
                  <div className="relative flex flex-col gap-2">
                    <h3 className="font-display text-5xl font-black uppercase leading-none">{row.cuisine}</h3>
                    <p className="text-sm leading-relaxed text-ink-foreground/70">{row.dishes}</p>
                  </div>
                </article>
              </Tilt>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
