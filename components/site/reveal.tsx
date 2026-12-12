'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

export function Reveal({
  children,
  delay = 0,
  className,
  as = 'div',
  y = 32,
}: {
  children: React.ReactNode
  delay?: number
  className?: string
  as?: 'div' | 'li' | 'figure' | 'article'
  y?: number
}) {
  const reduce = useReducedMotion()
  const Component = motion[as]
  return (
    <Component
      className={className}
      initial={reduce ? false : { opacity: 0, y, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Component>
  )
}

export function SectionHeading({
  kicker,
  title,
  accent,
  intro,
  tone = 'light',
  align = 'left',
}: {
  kicker: string
  title: string
  /** Last words rendered in serif italics for contrast. */
  accent?: string
  intro?: string
  tone?: 'light' | 'dark'
  align?: 'left' | 'center'
}) {
  const dark = tone === 'dark'
  return (
    <Reveal className={cn('flex max-w-2xl flex-col gap-5', align === 'center' && 'mx-auto items-center text-center')}>
      <p className={cn('flex items-center gap-3 font-display text-sm font-extrabold uppercase tracking-[0.3em]', dark ? 'text-safety' : 'text-hull')}>
        <span className={cn('h-px w-8', dark ? 'bg-safety' : 'bg-hull')} aria-hidden="true" />
        {kicker}
      </p>
      <h2 className="font-display text-5xl font-black uppercase leading-[0.92] text-balance md:text-7xl">
        {title}
        {accent && (
          <>
            {' '}
            <span className={cn('font-serif-i text-[0.92em] normal-case', dark ? 'text-safety' : 'text-hull')}>{accent}</span>
          </>
        )}
      </h2>
      {intro && <p className={cn('text-lg leading-relaxed text-pretty', dark ? 'text-ink-foreground/70' : 'text-muted-foreground')}>{intro}</p>}
    </Reveal>
  )
}
