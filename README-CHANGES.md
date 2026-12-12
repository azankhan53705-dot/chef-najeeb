# Chef Najeeb – redesign notes

Run: `pnpm install && pnpm dev`   |   Build: `pnpm build`

## What changed
- Hero: real-time 3D scene (react-three-fiber): a low-poly tanker rocking on animated waves at dusk, wake + bow spray,
  rotating radar, lit windows, clouds, stars. Camera reacts to the mouse and orbits as you scroll.
  Pauses when off-screen, lighter on phones/weak GPUs, static fallback when WebGL is missing, calm with reduced-motion.
- Ship animations: progress ship sails along the header while scrolling, ships sail across the section dividers,
  a ship follows the course line in the Sea log, and one sails past the footer.
- Marketing: clear value proposition, hire CTAs with a pre-filled WhatsApp message, cuisine ticker, animated stats,
  "Why sign Najeeb" section, SEO title/description, JSON-LD (Person) and a new OG image.
- 3D tilt cards (Why / Crew card / Menu), staggered reveals, masonry gallery without gaps.
- Fonts are self-hosted via @fontsource (no Google Fonts request).

## Edit content
`lib/content.ts` (texts, menu, stats, reasons) · `lib/site.ts` (phone, email, socials, WhatsApp message) · `lib/media.ts` (photos/videos)
Ship colours and shape: `components/site/ocean-scene.tsx`
