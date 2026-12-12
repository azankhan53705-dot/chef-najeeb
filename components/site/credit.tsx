'use client'

import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const URL = 'https://khybersystem.com/'

/** Last thing on the page: the Khyber System outro plays once when it scrolls into view. */
export function Credit() {
  const ref = useRef<HTMLVideoElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const v = ref.current
    if (!v || reduce) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          v.currentTime = 0
          v.play().catch(() => {})
        }
      },
      { threshold: 0.6 },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [reduce])

  return (
    <section aria-label="Website credit" className="bg-white text-[#0a0a0a]">
      <a
        href={URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group mx-auto flex max-w-3xl flex-col items-center gap-2 px-4 pb-10 pt-6"
        onMouseEnter={() => {
          const v = ref.current
          if (v && v.ended) {
            v.currentTime = 0
            v.play().catch(() => {})
          }
        }}
      >
        <div className="relative aspect-[4/3] w-72 overflow-hidden sm:w-80">
          <video
            ref={ref}
            src="/videos/khyber-outro.mp4"
            poster="/videos/khyber-outro-poster.jpg"
            muted
            playsInline
            preload="metadata"
            aria-label="Khyber System logo animation"
            className="absolute left-0 top-1/2 w-full -translate-y-1/2"
          />
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.3em] text-neutral-500 transition-colors group-hover:text-black">
          Website built by Khyber System
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </span>
      </a>
    </section>
  )
}
