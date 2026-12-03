import { ImageResponse } from 'next/og'

export const alt = 'Harmonia: a free music player for Android'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ display: 'flex', width: '100%', height: '100%', background: '#111410', color: '#f5f6f0', padding: '65px 76px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', fontSize: 27, fontWeight: 700 }}>Harmonia / Android</div>
          <div style={{ display: 'flex', flexDirection: 'column', fontSize: 108, fontWeight: 800, lineHeight: 1, letterSpacing: -7 }}>
            <span>Stream it.</span>
            <span style={{ color: '#d3f88c' }}>Keep it.</span>
          </div>
          <div style={{ display: 'flex', color: '#b2b8ad', fontSize: 26 }}>Synced lyrics · Offline listening</div>
        </div>
        <div style={{ position: 'absolute', display: 'flex', alignItems: 'center', justifyContent: 'center', width: 414, height: 414, right: 70, top: 109, background: '#1c261e', borderRadius: '50%' }}>
          {[378, 338, 298, 258, 218, 178, 138].map((diameter) => (
            <div key={diameter} style={{ display: 'flex', position: 'absolute', width: diameter, height: diameter, borderRadius: '50%', border: '1px solid #526457' }} />
          ))}
          <div style={{ display: 'flex', width: 98, height: 98, borderRadius: '50%', background: '#d3f88c', color: '#111410', fontSize: 47, fontWeight: 800, justifyContent: 'center', alignItems: 'center' }}>H</div>
        </div>
      </div>
    ),
    size,
  )
}
