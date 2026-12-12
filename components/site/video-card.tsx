'use client'

import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Pause, Play } from 'lucide-react'
import type { VideoItem } from '@/lib/media'
import { captions } from '@/lib/content'

export function InlineVideo({ item, className }: { item: Extract<VideoItem, { kind: 'video' }>; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const reduce = useReducedMotion()
  const [playing, setPlaying] = useState(false)
  const [userPaused, setUserPaused] = useState(false)

  useEffect(() => {
    const video = ref.current
    if (!video || reduce || userPaused) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {})
        else video.pause()
      },
      { threshold: 0.5 },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [reduce, userPaused])

  const toggle = () => {
    const video = ref.current
    if (!video) return
    if (video.paused) {
      setUserPaused(false)
      video.play().catch(() => {})
    } else {
      setUserPaused(true)
      video.pause()
    }
  }

  return (
    <div className={className}>
      <video
        ref={ref}
        className="size-full object-cover"
        src={item.poster ? item.src : `${item.src}#t=0.1`}
        poster={item.poster}
        muted
        loop
        playsInline
        preload="metadata"
        disablePictureInPicture
        aria-label={captions[item.id]}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? 'Pause video' : 'Play video'}
        className="absolute right-3 top-3 z-10 inline-flex size-10 items-center justify-center rounded-full bg-safety text-safety-foreground transition-transform hover:scale-105"
      >
        {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
      </button>
    </div>
  )
}

export function YouTubeFacade({ youtubeId, title, className }: { youtubeId: string; title: string; className?: string }) {
  const [active, setActive] = useState(false)
  if (active) {
    return (
      <iframe
        className={className}
        src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&mute=1&playsinline=1`}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
      />
    )
  }
  return (
    <button type="button" onClick={() => setActive(true)} className={className} aria-label={`Play video: ${title}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`} alt="" loading="lazy" className="size-full object-cover" />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="inline-flex size-14 items-center justify-center rounded-full bg-safety text-safety-foreground shadow-lg">
          <Play className="size-6" />
        </span>
      </span>
    </button>
  )
}
