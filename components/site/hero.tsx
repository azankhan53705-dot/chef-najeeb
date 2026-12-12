'use client'

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, MessageCircle } from 'lucide-react'
import { HeroScene } from './hero-scene'
import { site } from '@/lib/site'

const ease = [0.22, 1, 0.36, 1] as const

function SplitWord({ text, delay, className }: { text: string; delay: number; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <span className={className} aria-hidden="true">
      {text.split('').map((ch, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block"
            initial={reduce ? false : { y: '110%', rotate: 8 }}
            animate={{ y: 0, rotate: 0 }}
            transition={{ duration: 0.9, delay: delay + i * 0.045, ease }}
          >
            {ch}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

export function Hero() {
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const textY = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 140])
  const textOpacity = useTransform(scrollY, [0, 520], [1, reduce ? 1 : 0])

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 26 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease },
        }

  return (
    <section id="top" className="relative isolate flex min-h-[100svh] items-start overflow-hidden md:items-center text-ink-foreground">
      <HeroScene />
      {/* legibility veil for the headline + vignette */}
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,rgb(4_13_20/0.82)_0%,rgb(4_13_20/0.45)_38%,transparent_70%),linear-gradient(180deg,rgb(4_13_20/0.55)_0%,transparent_22%,transparent_70%,rgb(4_13_20/0.75)_100%)] max-md:bg-[linear-gradient(180deg,rgb(4_13_20/0.8)_0%,rgb(4_13_20/0.35)_45%,rgb(4_13_20/0.8)_100%)]" />

      <motion.div style={{ y: textY, opacity: textOpacity }} className="relative mx-auto w-full max-w-7xl px-4 pb-28 pt-28 md:px-8 md:pt-32">
        <div className="flex max-w-3xl flex-col gap-6">
          <motion.p
            {...rise(0.1)}
            className="inline-flex w-fit items-center gap-2.5 rounded-full border border-safety/40 bg-safety/10 px-4 py-1.5 font-display text-sm font-extrabold uppercase tracking-[0.22em] text-safety backdrop-blur"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-safety opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-safety" />
            </span>
            Ship’s chef · At sea since {site.startYear}
          </motion.p>

          <h1 className="font-display text-[clamp(5rem,15.5vw,12.5rem)] font-black uppercase leading-[0.8] tracking-tight">
            <span className="sr-only">Chef Najeeb, ship’s chef for cargo ships and tankers</span>
            <SplitWord text="CHEF" delay={0.2} className="block" />
            <SplitWord text="NAJEEB" delay={0.45} className="block bg-gradient-to-b from-white via-[#fbe7b8] to-safety bg-clip-text text-transparent" />
          </h1>

          <motion.p {...rise(0.85)} className="max-w-xl font-serif-i text-2xl leading-snug text-pretty md:text-4xl">
            The galley your crew will <span className="text-safety">talk about</span> long after the voyage.
          </motion.p>
          <motion.p {...rise(1)} className="hidden max-w-lg text-lg md:block leading-relaxed text-ink-foreground/80 text-pretty">
            Fifteen years feeding crews on cargo ships and tankers. Eight cuisines, fresh bakes and the grill, cooked for the people who keep your
            vessel moving.
          </motion.p>

          <motion.div {...rise(1.15)} className="flex flex-wrap gap-3 pt-2">
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-14 items-center gap-2.5 rounded-full bg-safety px-8 font-display text-xl font-extrabold uppercase tracking-wider text-safety-foreground shadow-[0_14px_40px_-10px_rgb(244_197_66/0.65)] transition-all hover:-translate-y-1 hover:shadow-[0_20px_50px_-10px_rgb(244_197_66/0.85)]"
            >
              <MessageCircle className="size-5 transition-transform group-hover:rotate-12" aria-hidden="true" />
              Hire for your next voyage
            </a>
            <a
              href="#galley"
              className="inline-flex min-h-14 items-center gap-2 rounded-full px-7 font-display text-xl font-extrabold uppercase tracking-wider ring-2 ring-ink-foreground/50 backdrop-blur transition-colors hover:bg-ink-foreground hover:text-ink"
            >
              See the galley
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
          </motion.div>

          <motion.ul
            {...rise(1.3)}
            className="hidden flex-wrap gap-x-6 gap-y-2 pt-4 text-[13px] md:flex font-semibold uppercase tracking-[0.16em] text-ink-foreground/70"
          >
            {['Cargo ships & tankers', 'Pashto · Urdu · English', 'Based in Pakistan'].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-hull" aria-hidden="true" />
                {t}
              </li>
            ))}
          </motion.ul>
        </div>
      </motion.div>

      <motion.div style={{ opacity: textOpacity }} aria-hidden="true" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.35em] text-ink-foreground/60 md:flex">
        Scroll to sail
        <span className="relative h-10 w-px overflow-hidden bg-ink-foreground/20">
          <motion.span className="absolute inset-x-0 top-0 h-4 bg-safety" animate={{ y: [-16, 40] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }} />
        </span>
      </motion.div>
    </section>
  )
}
