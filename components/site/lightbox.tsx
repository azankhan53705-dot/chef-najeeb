'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { MediaItem } from '@/lib/media'
import { captions } from '@/lib/content'

export function Lightbox({
  items,
  index,
  onClose,
  onIndex,
}: {
  items: MediaItem[]
  index: number | null
  onClose: () => void
  onIndex: (i: number) => void
}) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const open = index !== null
  const item = open ? items[index] : null

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
      previous?.focus()
    }
  }, [open])

  useEffect(() => {
    if (index === null) return
    const go = (delta: number) => onIndex((index + delta + items.length) % items.length)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, items.length, onClose, onIndex])

  return (
    <AnimatePresence>
      {item && index !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={captions[item.id]}
          className="fixed inset-0 z-50 flex flex-col bg-ink/95 text-ink-foreground backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <div className="flex items-center justify-between p-4">
            <span className="font-display text-lg font-extrabold text-ink-foreground/70">
              {index + 1} / {items.length}
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="inline-flex size-11 items-center justify-center rounded-full ring-1 ring-ink-foreground/25 hover:bg-ink-foreground/10"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center px-4" onClick={(e) => e.stopPropagation()}>
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="relative h-full max-h-[75svh] w-full max-w-4xl"
            >
              {item.kind === 'photo' && (
                <Image src={item.src} alt={captions[item.id]} fill sizes="100vw" className="object-contain" />
              )}
              {item.kind === 'video' && (
                <video
                  className="mx-auto h-full max-h-[75svh]"
                  src={item.src}
                  poster={item.poster}
                  muted
                  loop
                  playsInline
                  autoPlay
                  controls
                  aria-label={captions[item.id]}
                />
              )}
              {item.kind === 'youtube' && (
                <iframe
                  className="mx-auto aspect-video w-full"
                  src={`https://www.youtube-nocookie.com/embed/${item.youtubeId}?mute=1&playsinline=1`}
                  title={captions[item.id]}
                  allowFullScreen
                />
              )}
            </motion.div>
          </div>

          <div className="flex items-center gap-4 p-4" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              aria-label="Previous"
              onClick={() => onIndex((index - 1 + items.length) % items.length)}
              className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-ink-foreground/10 hover:bg-safety hover:text-safety-foreground"
            >
              <ChevronLeft className="size-5" />
            </button>
            <p className="flex-1 text-center leading-relaxed text-pretty">{captions[item.id]}</p>
            <button
              type="button"
              aria-label="Next"
              onClick={() => onIndex((index + 1) % items.length)}
              className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-ink-foreground/10 hover:bg-safety hover:text-safety-foreground"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
