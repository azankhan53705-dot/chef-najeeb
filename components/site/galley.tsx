'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Expand } from 'lucide-react'
import { Reveal, SectionHeading } from './reveal'
import { Lightbox } from './lightbox'
import { InlineVideo, YouTubeFacade } from './video-card'
import { captions } from '@/lib/content'
import { photos, videos, type MediaItem } from '@/lib/media'

const [p0, p1, p2, p3, p4, p5, p6, p7, p8] = photos
const [v0, v1, ...moreVideos] = videos
const layout: MediaItem[] = [p0, v0, p1, p2, p6, p4, v1, p5, p7, p8, p3, ...moreVideos].filter(Boolean)

export function Galley() {
  const [index, setIndex] = useState<number | null>(null)

  return (
    <section id="galley" className="scroll-mt-20 bg-background py-24 md:py-36">
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-4 md:px-8">
        <SectionHeading
          kicker="Galley"
          title="Straight from the"
          accent="ship’s kitchen."
          intro="Real photos and clips, taken between watches while working at sea."
        />

        <ul className="columns-2 gap-3 md:columns-3 md:gap-5 lg:columns-4">
          {layout.map((item, i) => {
            const caption = captions[item.id]
            const ratio = item.kind === 'photo' ? `${item.width} / ${item.height}` : item.kind === 'video' ? '9 / 16' : '16 / 9'
            return (
              <Reveal
                as="li"
                key={item.id}
                delay={(i % 4) * 0.08}
                className="group relative mb-3 break-inside-avoid md:mb-5"
              >
                <figure className="flex flex-col gap-2">
                  <div
                    className="relative overflow-hidden rounded-2xl bg-muted ring-1 ring-border shadow-[0_24px_50px_-30px_rgb(10_28_40/0.6)]"
                    style={{ aspectRatio: ratio }}
                  >
                    {item.kind === 'photo' && (
                      <>
                        <Image
                          src={item.src}
                          alt={caption}
                          fill
                          loading="lazy"
                          sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                          className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                          style={{ objectPosition: item.focus }}
                        />
                        <button
                          type="button"
                          onClick={() => setIndex(i)}
                          className="absolute inset-0 flex items-end justify-end p-3"
                          aria-label={`Open: ${caption}`}
                        >
                          <span className="inline-flex size-10 items-center justify-center rounded-full bg-safety text-safety-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
                            <Expand className="size-4" aria-hidden="true" />
                          </span>
                        </button>
                      </>
                    )}
                    {item.kind === 'video' && (
                      <>
                        <InlineVideo item={item} className="absolute inset-0" />
                        <button
                          type="button"
                          onClick={() => setIndex(i)}
                          aria-label={`Open: ${caption}`}
                          className="absolute bottom-3 right-3 z-10 inline-flex size-10 items-center justify-center rounded-full bg-ink/85 text-ink-foreground backdrop-blur"
                        >
                          <Expand className="size-4" aria-hidden="true" />
                        </button>
                      </>
                    )}
                    {item.kind === 'youtube' && (
                      <YouTubeFacade youtubeId={item.youtubeId} title={caption} className="absolute inset-0 size-full" />
                    )}
                  </div>
                  <figcaption className="border-l-2 border-hull pl-3 text-sm leading-relaxed text-muted-foreground text-pretty">
                    {caption}
                  </figcaption>
                </figure>
              </Reveal>
            )
          })}
        </ul>
      </div>

      <Lightbox items={layout} index={index} onClose={() => setIndex(null)} onIndex={setIndex} />
    </section>
  )
}
