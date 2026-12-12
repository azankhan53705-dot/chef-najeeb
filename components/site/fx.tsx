'use client'

import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { cn } from '@/lib/utils'

/** 3D tilt-on-hover wrapper with a moving glare. Disabled for touch and reduced motion. */
export function Tilt({
  children,
  className,
  max = 9,
  glare = true,
}: {
  children: React.ReactNode
  className?: string
  max?: number
  glare?: boolean
}) {
  const reduce = useReducedMotion()
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const sx = useSpring(px, { stiffness: 220, damping: 22 })
  const sy = useSpring(py, { stiffness: 220, damping: 22 })
  const rotateY = useTransform(sx, [0, 1], [-max, max])
  const rotateX = useTransform(sy, [0, 1], [max, -max])
  const gx = useTransform(sx, (v) => `${v * 100}%`)
  const gy = useTransform(sy, (v) => `${v * 100}%`)
  const glareBg = useTransform([gx, gy], ([x, y]) => `radial-gradient(circle at ${x} ${y}, rgb(255 255 255 / 0.28), transparent 55%)`)

  if (reduce) return <div className={className}>{children}</div>

  return (
    <div style={{ perspective: 1000 }} className={className}>
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        onPointerMove={(e) => {
          if (e.pointerType === 'touch') return
          const r = e.currentTarget.getBoundingClientRect()
          px.set((e.clientX - r.left) / r.width)
          py.set((e.clientY - r.top) / r.height)
        }}
        onPointerLeave={() => {
          px.set(0.5)
          py.set(0.5)
        }}
        className="relative size-full"
      >
        {children}
        {glare && (
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] mix-blend-soft-light"
            style={{ background: glareBg }}
          />
        )}
      </motion.div>
    </div>
  )
}

/** Counts up once when scrolled into view. */
export function CountUp({ to, suffix = '', className }: { to: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const reduce = useReducedMotion()
  const [n, setN] = useState(reduce ? to : 0)

  useEffect(() => {
    if (!inView || reduce) return
    const c = animate(0, to, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [inView, reduce, to])

  return (
    <span ref={ref} className={className}>
      {n}
      {suffix}
    </span>
  )
}

/** Animated SVG sea with a little ship that sails across, used as a section divider. */
export function ShipDivider({ from = 'ink', to = 'background', className }: { from?: string; to?: string; className?: string }) {
  return (
    <div className={cn('relative h-24 overflow-hidden md:h-32', className)} aria-hidden="true" style={{ background: `var(--${to})` }}>
      <div className="absolute inset-x-0 bottom-0 top-0" style={{ background: `var(--${from})` }} />
      <svg className="absolute inset-x-0 bottom-0 h-full w-[200%] animate-swell" viewBox="0 0 1440 120" preserveAspectRatio="none" style={{ color: `var(--${to})` }}>
        <path fill="var(--sea)" d="M0 70 C 120 30 240 110 360 70 S 600 30 720 70 S 960 110 1080 70 S 1320 30 1440 70 V120 H0 Z" />
        <path fill="currentColor" d="M0 90 C 140 60 260 120 400 90 S 640 60 760 90 S 1000 120 1120 90 S 1340 60 1440 90 V120 H0 Z" />
      </svg>
      <div className="absolute bottom-[38%] left-0 animate-sail">
        <div className="animate-bob">
          <MiniShip className="h-9 w-24 -scale-x-100 md:h-12 md:w-32" />
        </div>
      </div>
    </div>
  )
}

export function MiniShip({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 60" className={className} fill="none">
      <path d="M4 36 H152 L138 52 H20 Z" fill="#b8372a" />
      <path d="M4 36 H152 L148 41 H8 Z" fill="#101f2b" />
      <rect x="8" y="31" width="120" height="5" fill="#7c3a2c" />
      <rect x="22" y="29" width="92" height="2.5" fill="#f4c542" />
      <rect x="22" y="23" width="82" height="3" rx="1.5" fill="#d4523a" />
      <rect x="108" y="14" width="26" height="17" fill="#f1ecdf" />
      <rect x="112" y="6" width="18" height="8" fill="#f1ecdf" />
      <rect x="110" y="20" width="22" height="2.5" fill="#ffc866" />
      <rect x="114" y="9" width="14" height="2" fill="#ffc866" />
      <rect x="132" y="8" width="7" height="14" fill="#b8372a" />
      <rect x="132" y="8" width="7" height="3" fill="#0d1318" />
      <rect x="120" y="0" width="1.6" height="7" fill="#f1ecdf" />
    </svg>
  )
}
