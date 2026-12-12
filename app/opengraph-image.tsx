import { ImageResponse } from 'next/og'

export const alt = "Chef Najeeb | Ship's Chef"
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          gap: 56,
          padding: 80,
          background: 'linear-gradient(135deg,#0a1c28 0%,#12495b 70%,#d4452e 130%)',
          color: '#f6f0e1',
        }}
      >
        <div
          style={{
            width: 240,
            height: 240,
            borderRadius: 40,
            background: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 110,
            fontWeight: 800,
            color: '#0b1f3a',
            borderBottom: '14px solid #f4c542',
          }}
        >
          CN
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ fontSize: 28, letterSpacing: 6, color: '#f4c542', textTransform: 'uppercase' }}>
            {"Ship's Chef · Since 2011"}
          </div>
          <div style={{ fontSize: 104, fontWeight: 800, lineHeight: 1 }}>Chef Najeeb</div>
          <div style={{ fontSize: 40, opacity: 0.8 }}>Fifteen years feeding crews at sea.</div>
        </div>
      </div>
    ),
    size,
  )
}
