import { CountUp } from './fx'
import { Reveal } from './reveal'
import { cuisineTicker, stats } from '@/lib/content'

export function Ticker() {
  const row = [...cuisineTicker, ...cuisineTicker]
  return (
    <div className="relative overflow-hidden bg-safety py-4 text-safety-foreground" aria-hidden="true">
      <div className="hazard-tape absolute inset-x-0 top-0 h-1.5" />
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap font-display text-3xl font-black uppercase tracking-wider md:text-4xl">
        {[...row, ...row].map((c, i) => (
          <span key={i} className="flex items-center gap-10">
            {c}
            <span className="text-hull">✦</span>
          </span>
        ))}
      </div>
      <div className="hazard-tape absolute inset-x-0 bottom-0 h-1.5" />
    </div>
  )
}

export function Stats() {
  return (
    <section aria-label="Chef Najeeb at a glance" className="bg-ink py-16 text-ink-foreground md:py-20">
      <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-y-10 px-4 md:grid-cols-4 md:px-8">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08} className="flex flex-col items-center gap-2 text-center md:border-r md:border-ink-foreground/10 md:last:border-0">
            <dd className="order-1 font-display text-7xl font-black leading-none text-safety md:text-8xl">
              <CountUp to={s.value} suffix={s.suffix} />
            </dd>
            <dt className="order-2 text-xs font-semibold uppercase tracking-[0.25em] text-ink-foreground/65">{s.label}</dt>
          </Reveal>
        ))}
      </dl>
    </section>
  )
}
