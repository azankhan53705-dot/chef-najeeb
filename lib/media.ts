import type { CaptionKey } from './content'

export type PhotoItem = {
  kind: 'photo'
  id: CaptionKey
  src: string
  width: number
  height: number
  /** CSS object-position, chosen so faces are never cropped. */
  focus: string
  wide?: boolean
}

export type VideoItem =
  | {
      kind: 'video'
      id: CaptionKey
      src: string
      poster?: string
    }
  | {
      kind: 'youtube'
      id: CaptionKey
      youtubeId: string
    }

export type MediaItem = PhotoItem | VideoItem

export const photos: PhotoItem[] = [
  { kind: 'photo', id: 'mixedGrill', src: '/images/mixed-grill-baklava.jpeg', width: 1491, height: 672, focus: '50% 60%', wide: true },
  { kind: 'photo', id: 'breadRolls', src: '/images/bread-rolls.jpeg', width: 672, height: 1491, focus: '50% 55%' },
  { kind: 'photo', id: 'skewers', src: '/images/chicken-skewers.jpeg', width: 864, height: 1151, focus: '50% 50%' },
  { kind: 'photo', id: 'deck', src: '/images/chef-tanker-deck.jpeg', width: 864, height: 1151, focus: '70% 30%' },
  { kind: 'photo', id: 'blackCap', src: '/images/chef-black-cap.jpeg', width: 864, height: 1152, focus: '60% 40%' },
  { kind: 'photo', id: 'whiteJacket', src: '/images/chef-white-jacket.jpeg', width: 864, height: 1152, focus: '55% 35%' },
  { kind: 'photo', id: 'spread', src: '/images/chef-galley-spread.jpeg', width: 1152, height: 864, focus: '55% 25%', wide: true },
  { kind: 'photo', id: 'redFish', src: '/images/chef-red-snappers.jpeg', width: 736, height: 1338, focus: '50% 30%' },
  { kind: 'photo', id: 'donuts', src: '/images/glazed-donuts.jpeg', width: 1280, height: 721, focus: '50% 50%', wide: true },
]

/**
 * Add more clips here. For YouTube use:
 * { kind: 'youtube', id: 'someCaptionKey', youtubeId: 'VIDEO_ID' }
 */
export const videos: VideoItem[] = [
  { kind: 'video', id: 'clipWraps', src: '/videos/clip-1.mp4' },
  { kind: 'video', id: 'clipHummus', src: '/videos/clip-2.mp4', poster: '/videos/clip-2-poster.jpg' },
]

export const portrait = photos.find((p) => p.id === 'deck')!
