import Image from 'next/image'
import { Reveal, SectionHeading } from './reveal'
import { Tilt } from './fx'
import { captions, particulars } from '@/lib/content'
import { photos } from '@/lib/media'

const jacket = photos.find((p) => p.id === 'whiteJacket')!
const cap = photos.find((p) => p.id === 'blackCap')!

export function About() {
  return (
    <section id="crew" className="relative scroll-mt-20 overflow-hidden bg-secondary py-24 md:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-10 size-[28rem] rounded-full bg-safety/30 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl gap-16 px-4 md:px-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div className="flex flex-col gap-8">
          <SectionHeading kicker="Crew card" title="A small galley with a" accent="big responsibility." />
          <Reveal delay={0.05} className="flex flex-col gap-5 text-lg leading-relaxed text-pretty">
            <p>
              I’m Najeebullah, Chef Najeeb to the crews I cook for. Since 2011 I have worked as a chef aboard cargo ships and tankers, keeping long
              voyages running on good food.
            </p>
            <p className="text-muted-foreground">
              Weeks between ports, a crew from many countries and one kitchen that never closes. From Arabic platters to Pakistani classics, Italian
              bakes and BBQ on the grill, I cook so every sailor gets a taste of home.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative aspect-[16/10] w-full max-w-md overflow-hidden rounded-2xl ring-1 ring-border">
              <Image src={cap.src} alt={captions.blackCap} fill sizes="(min-width: 1024px) 28rem, 90vw" className="object-cover transition-transform duration-1000 hover:scale-105" style={{ objectPosition: cap.focus }} />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-4 text-sm font-semibold uppercase tracking-[0.2em] text-ink-foreground">
                Galley, mid-voyage
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <Tilt max={6} className="mx-auto w-full max-w-xl rounded-3xl">
            <article aria-label="Seafarer record" className="relative overflow-hidden rounded-3xl bg-card shadow-[0_50px_90px_-40px_rgb(10_28_40/0.75)] ring-1 ring-border">
              <header className="flex items-center justify-between bg-ink px-6 py-4 text-ink-foreground">
                <span className="font-display text-xl font-extrabold uppercase tracking-[0.15em]">Seafarer’s record</span>
                <span className="rounded-full bg-safety px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-safety-foreground">Galley dept.</span>
              </header>
              <div className="hazard-tape h-1.5" aria-hidden="true" />
              <div className="flex flex-col gap-6 p-6 pb-20 sm:flex-row">
                <div className="relative aspect-[3/4] w-36 shrink-0 overflow-hidden rounded-xl ring-4 ring-secondary sm:w-40">
                  <Image src={jacket.src} alt={captions.whiteJacket} fill sizes="160px" className="object-cover" style={{ objectPosition: jacket.focus }} />
                </div>
                <dl className="flex flex-1 flex-col">
                  {particulars.map((row) => (
                    <div key={row.label} className="flex items-baseline justify-between gap-4 border-b border-dashed border-border py-2.5 last:border-0">
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">{row.label}</dt>
                      <dd className="text-right font-semibold">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-5 right-6 rotate-[-8deg] rounded-md border-4 border-hull px-3 py-1 font-display text-3xl font-black uppercase tracking-widest text-hull opacity-80"
              >
                Fit for sea
              </span>
            </article>
          </Tilt>
        </Reveal>
      </div>
    </section>
  )
}
