'use client'

import { useState } from 'react'
import { Check, Copy, MessageCircle, Mail } from 'lucide-react'
import { Reveal } from './reveal'
import { SocialLinks } from './social-links'
import { MiniShip } from './fx'
import { site } from '@/lib/site'

function CopyRow({ label, value, href }: { label: string; value: string; href: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {}
  }
  return (
    <div className="flex items-center justify-between gap-3 border-b border-dashed border-border py-4">
      <div className="flex min-w-0 flex-col gap-1">
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">{label}</span>
        <a href={href} className="truncate text-lg font-semibold transition-colors hover:text-hull">
          {value}
        </a>
      </div>
      <button
        type="button"
        onClick={copy}
        className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full px-4 text-sm font-semibold ring-1 ring-border transition-colors hover:bg-secondary"
      >
        {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
        <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
      </button>
    </div>
  )
}

export function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden bg-[linear-gradient(180deg,#0a1c28_0%,#12495b_60%,#d4452e_150%)] py-24 text-ink-foreground md:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-40 overflow-hidden opacity-80">
        <div className="absolute bottom-10 left-0 animate-sail [animation-duration:55s]">
          <div className="animate-bob">
            <MiniShip className="h-12 w-32 -scale-x-100" />
          </div>
        </div>
        <svg className="absolute inset-x-0 bottom-0 h-20 w-[200%] animate-swell text-abyss" viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path fill="currentColor" d="M0 70 C 120 30 240 110 360 70 S 600 30 720 70 S 960 110 1080 70 S 1320 30 1440 70 V120 H0 Z" />
        </svg>
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-12 px-4 md:px-8">
        <Reveal className="flex max-w-3xl flex-col items-center gap-6 text-center">
          <p className="flex items-center gap-3 font-display text-sm font-extrabold uppercase tracking-[0.3em] text-safety">
            <span className="h-px w-8 bg-safety" aria-hidden="true" />
            Sign on
            <span className="h-px w-8 bg-safety" aria-hidden="true" />
          </p>
          <h2 className="font-display text-6xl font-black uppercase leading-[0.9] text-balance md:text-8xl">
            Need a chef for the <span className="font-serif-i text-safety">next voyage?</span>
          </h2>
          <p className="max-w-xl text-lg leading-relaxed text-ink-foreground/80 text-pretty">
            Crewing managers and captains: message me directly. WhatsApp is the fastest way to reach me, even between ports.
          </p>
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex min-h-16 items-center gap-3 rounded-full bg-safety px-10 font-display text-2xl font-extrabold uppercase tracking-wider text-safety-foreground shadow-[0_20px_60px_-15px_rgb(244_197_66/0.8)] transition-all hover:-translate-y-1"
          >
            <span aria-hidden="true" className="absolute inset-0 -z-10 animate-ping rounded-full bg-safety/40 [animation-duration:2.6s]" />
            <MessageCircle className="size-6 transition-transform group-hover:rotate-12" aria-hidden="true" />
            Message on WhatsApp
          </a>
          <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-ink-foreground/70 underline-offset-4 hover:text-safety hover:underline">
            <Mail className="size-4" aria-hidden="true" />
            or send an email
          </a>
        </Reveal>

        <Reveal delay={0.1} className="w-full max-w-3xl">
          <article className="rounded-3xl bg-card p-8 text-card-foreground shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7)] md:p-10">
            <CopyRow label="Phone / WhatsApp" value={site.phoneDisplay} href={`tel:${site.phoneRaw}`} />
            <CopyRow label="Email" value={site.email} href={`mailto:${site.email}`} />
            <div className="flex flex-col gap-3 pt-6">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">Follow the galley</span>
              <SocialLinks />
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
