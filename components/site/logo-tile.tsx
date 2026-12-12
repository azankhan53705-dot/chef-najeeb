import { site } from '@/lib/site'
import { cn } from '@/lib/utils'

export function LogoTile({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        'relative inline-flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#ffffff] ring-2 ring-safety ring-offset-2 ring-offset-ink',
        className,
      )}
    >
      {site.logoSrc ? (
        // Crops the hat-and-anchor emblem out of the wide logo artwork (source is 1408x768).
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={site.logoSrc}
          alt="Chef Najeeb logo"
          className="absolute max-w-none"
          style={{ width: '370%', left: '-133%', top: '-28%' }}
        />
      ) : (
        <span className="font-display text-xl font-black leading-none text-safety-foreground" aria-hidden="true">
          CN
        </span>
      )}
    </span>
  )
}
