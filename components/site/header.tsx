'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { LogoTile } from './logo-tile'
import { MiniShip } from './fx'
import { nav } from '@/lib/content'
import { site } from '@/lib/site'
import { cn } from '@/lib/utils'

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollYProgress } = useScroll()
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 })
  const shipLeft = useTransform(smooth, (v) => `calc(${v * 100}% - ${v * 48}px)`)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={cn('fixed inset-x-0 top-0 z-40 text-ink-foreground transition-all duration-500', scrolled || open ? 'glass shadow-[0_10px_40px_-20px_rgb(0_0_0/0.6)]' : 'bg-transparent')}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-safety focus:px-4 focus:py-2 focus:text-safety-foreground"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-6 px-4 md:px-8">
        <a href="#top" className="flex items-center gap-3">
          <LogoTile className="size-10" />
          <span className="flex flex-col leading-none">
            <span className="font-display text-2xl font-extrabold uppercase tracking-wide">Chef Najeeb</span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-ink-foreground/60">Ship’s galley</span>
          </span>
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-[13px] font-semibold uppercase tracking-[0.18em]">
            {nav.slice(0, -1).map((item) => (
              <li key={item.href}>
                <a href={item.href} className="group relative py-2 text-ink-foreground/80 transition-colors hover:text-safety">
                  {item.label}
                  <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-safety transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-11 items-center rounded-full bg-safety px-6 font-display text-lg font-extrabold uppercase tracking-wider text-safety-foreground transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-8px_rgb(244_197_66/0.7)] sm:inline-flex"
          >
            Hire Najeeb
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="inline-flex size-11 items-center justify-center rounded-full ring-1 ring-ink-foreground/30 lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* voyage progress: a ship sails along the top bar as you scroll */}
      <div className="pointer-events-none relative h-[3px] bg-ink-foreground/10" aria-hidden="true">
        <motion.div className="absolute inset-y-0 left-0 origin-left bg-gradient-to-r from-hull to-safety" style={{ scaleX: smooth, width: '100%' }} />
        <motion.div className="absolute -top-[22px] w-12" style={{ left: shipLeft }}>
          <MiniShip className="h-7 w-12 drop-shadow-[0_2px_6px_rgb(0_0_0/0.5)]" />
        </motion.div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            className="overflow-hidden border-t border-ink-foreground/10 lg:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            <ul className="mx-auto flex max-w-7xl flex-col px-4 py-2">
              {nav.map((item, i) => (
                <motion.li key={item.href} initial={{ x: -16, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.05 * i }}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-14 items-center justify-between border-b border-ink-foreground/10 font-display text-3xl font-extrabold uppercase"
                  >
                    {item.label}
                    <span className="text-safety">→</span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
