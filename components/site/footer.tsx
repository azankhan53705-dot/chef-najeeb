import { MessageCircle } from 'lucide-react'
import { LogoTile } from './logo-tile'
import { SocialLinks } from './social-links'
import { site } from '@/lib/site'

export function Footer() {
  return (
    <footer className="bg-abyss text-ink-foreground">
      <div className="hazard-tape h-3" aria-hidden="true" />
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-12 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex items-center gap-4">
          <LogoTile />
          <div className="flex flex-col gap-1">
            <span className="font-display text-3xl font-extrabold uppercase">Chef Najeeb</span>
            <span className="text-sm text-ink-foreground/65">Fifteen years feeding crews at sea.</span>
          </div>
        </div>
        <SocialLinks />
      </div>
      <p className="mx-auto max-w-7xl border-t border-ink-foreground/10 px-4 py-6 pb-24 text-sm text-ink-foreground/55 md:px-8 md:pb-6">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </p>
    </footer>
  )
}

export function WhatsAppFloat() {
  return (
    <a
      href={site.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex min-h-14 items-center gap-2 rounded-full bg-safety px-5 font-display text-lg font-extrabold uppercase tracking-wider text-safety-foreground shadow-[0_14px_40px_-8px_rgb(0_0_0/0.6)] ring-2 ring-ink transition-transform hover:-translate-y-1"
    >
      <MessageCircle className="size-5" aria-hidden="true" />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  )
}
