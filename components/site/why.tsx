import { Anchor, CakeSlice, Languages, UtensilsCrossed } from 'lucide-react'
import { Reveal, SectionHeading } from './reveal'
import { Tilt } from './fx'
import { reasons } from '@/lib/content'

const icons = { utensils: UtensilsCrossed, anchor: Anchor, cake: CakeSlice, languages: Languages }

export function Why() {
  return (
    <section id="why" className="scroll-mt-20 bg-background py-24 md:py-36">
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-4 md:px-8">
        <SectionHeading
          kicker="Why sign Najeeb"
          title="Happy crews start in the"
          accent="galley."
          intro="Good food is the cheapest way to keep a crew steady on a long contract. Here is what you get when Chef Najeeb comes aboard."
        />

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => {
            const Icon = icons[r.icon]
            return (
              <Reveal as="li" key={r.title} delay={i * 0.09}>
                <Tilt className="h-full" max={7}>
                  <article className="group relative flex h-full flex-col gap-5 overflow-hidden rounded-2xl bg-card p-7 shadow-[0_30px_60px_-34px_rgb(10_28_40/0.55)] ring-1 ring-border transition-colors hover:ring-hull/50">
                    <span aria-hidden="true" className="absolute -right-3 -top-6 font-display text-[9rem] font-black leading-none text-secondary transition-colors group-hover:text-safety/40">
                      {i + 1}
                    </span>
                    <span className="relative inline-flex size-14 items-center justify-center rounded-xl bg-ink text-safety shadow-[0_12px_24px_-10px_rgb(10_28_40/0.7)] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                      <Icon className="size-7" aria-hidden="true" />
                    </span>
                    <h3 className="relative font-display text-3xl font-extrabold uppercase leading-[0.95]">{r.title}</h3>
                    <p className="relative leading-relaxed text-muted-foreground text-pretty">{r.body}</p>
                  </article>
                </Tilt>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
