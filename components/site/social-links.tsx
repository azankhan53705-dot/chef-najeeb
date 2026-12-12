import { ArrowUpRight } from 'lucide-react'
import { site } from '@/lib/site'
import { cn } from '@/lib/utils'

const links = [
  { label: 'Instagram', href: site.socials.instagram },
  { label: 'TikTok', href: site.socials.tiktok },
  { label: 'Facebook', href: site.socials.facebook },
]

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn('flex flex-wrap gap-2', className)}>
      {links.map((l) => (
        <li key={l.label}>
          <a
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-sm font-semibold uppercase tracking-wider ring-1 ring-current/25 transition-colors hover:bg-safety hover:text-safety-foreground"
          >
            {l.label}
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  )
}
