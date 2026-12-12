'use client'

import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { Reveal, SectionHeading } from './reveal'
import { MiniShip } from './fx'
import { seaLog } from '@/lib/content'

export function Timeline() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] })
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24 })
  const shipTop = useTransform(p, [0, 1], ['0%', '100%'])

  return (
    <section id="log" className="relative scroll-mt-20 overflow-hidden bg-ink py-24 text-ink-foreground md:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 bottom-0 size-[36rem] rounded-full bg-sea/50 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-4 md:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading tone="dark" kicker="Sea log" title="At sea since" accent="2011." intro="The short version of fifteen years in the galley. Follow the ship down the course line." />
        </div>

        <div ref={ref} className="relative pl-14 md:pl-20">
          {/* course line */}
          <div aria-hidden="true" className="absolute bottom-2 left-5 top-2 w-px border-l-2 border-dashed border-ink-foreground/20 md:left-8" />
          <motion.div aria-hidden="true" className="absolute left-5 top-2 w-0.5 origin-top bg-gradient-to-b from-safety to-hull md:left-[33px]" style={{ height: 'calc(100% - 1rem)', scaleY: reduce ? 1 : p }} />
          <motion.div aria-hidden="true" className="absolute left-0 top-2 z-10 -ml-3 w-14 -translate-y-1/2 md:left-3 md:w-[4.5rem]" style={{ top: shipTop }}>
            <div className="-rotate-90">
              <MiniShip className="h-8 w-14 -scale-x-100 drop-shadow-[0_4px_10px_rgb(0,0,0,0.6)] md:h-10 md:w-[4.5rem]" />
            </div>
          </motion.div>

          <ol className="flex flex-col gap-8">
            {seaLog.map((row, i) => (
              <Reveal as="li" key={row.when} delay={0.05} className="relative">
                <span aria-hidden="true" className="absolute -left-[3.15rem] top-6 grid size-5 place-items-center rounded-full bg-ink ring-2 ring-safety md:-left-[4.1rem]">
                  <span className="size-1.5 rounded-full bg-safety" />
                </span>
                <article className="glass rounded-2xl p-6 md:p-8">
                  <p className="font-display text-3xl font-black uppercase tracking-wide text-safety md:text-4xl">{row.when}</p>
                  <p className="mt-2 text-lg leading-relaxed text-ink-foreground/85 text-pretty">{row.entry}</p>
                  <p aria-hidden="true" className="mt-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-ink-foreground/40">
                    Entry {String(i + 1).padStart(2, '0')}
                  </p>
                </article>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
