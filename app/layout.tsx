import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import '@fontsource/big-shoulders-display/700'
import '@fontsource/big-shoulders-display/800'
import '@fontsource/big-shoulders-display/900'
import '@fontsource-variable/fraunces/wght-italic'
import '@fontsource-variable/archivo/index'
import './globals.css'
import { site } from '@/lib/site'

const title = "Chef Najeeb | Ship's Chef for Cargo Ships & Tankers"
const description =
  "Chef Najeeb (Najeebullah) is an experienced ship's chef from Pakistan. 15 years at sea cooking Arabic, Indian, Pakistani, Turkish, Italian, Chinese, Continental and BBQ for cargo ship and tanker crews. Message on WhatsApp to hire."

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  keywords: [
    "ship's chef",
    'marine chef',
    'seafarer cook',
    'tanker chef',
    'cargo ship cook',
    'galley chef Pakistan',
    'Chef Najeeb',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    title,
    description: 'Fifteen years feeding crews at sea. Eight cuisines, one galley.',
    url: site.url,
    siteName: 'Chef Najeeb',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title, description: 'Fifteen years feeding crews at sea.' },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0a1c28',
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Najeebullah (Chef Najeeb)',
  jobTitle: "Ship's Chef",
  url: site.url,
  telephone: site.phoneRaw,
  email: site.email,
  nationality: 'Pakistani',
  knowsLanguage: ['Pashto', 'Urdu', 'English'],
  knowsAbout: ['Arabic cuisine', 'Indian cuisine', 'Pakistani cuisine', 'Turkish cuisine', 'Italian cuisine', 'Chinese cuisine', 'BBQ', 'Marine catering'],
  sameAs: Object.values(site.socials),
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
