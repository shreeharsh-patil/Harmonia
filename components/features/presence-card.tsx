'use client'

import { useEffect, useRef, useState } from 'react'


import { LogoMark } from '@/components/ui/logo'

const STATUS = [
  ['Stream', 'Direct, active'],
  ['Lyrics', 'LRCLib, synchronized'],
  ['Media session', 'Lock screen enabled'],
] as const

/**
 * Android Media Notification and lock-screen session preview for Harmonia Mobile.
 */
export function PresenceCard() {
  const [elapsed, setElapsed] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const [now, setNow] = useState<Date | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        const visible = entry?.isIntersecting ?? false
        el.dataset.inView = visible ? 'true' : 'false'
        setIsVisible(visible)
      },
      { threshold: 0.1 },
    )
    io.observe(el)

    const onVisibility = () => {
      el.dataset.paused = document.hidden ? 'true' : 'false'
    }
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  useEffect(() => {
    if (!isVisible) return
    setNow(new Date())
    const id = window.setInterval(() => {
      if (document.hidden) return
      setElapsed((s) => (s + 1) % 600)
      setNow(new Date())
    }, 1000)
    return () => window.clearInterval(id)
  }, [isVisible])

  const mm = String(Math.floor(elapsed / 60)).padStart(2, '0')
  const ss = String(elapsed % 60).padStart(2, '0')

  const glyph = 'fill-current'
  const clock = now ? now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: false }) : '--:--'
  const dateLabel = now ? now.toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'long' }) : ' '

  return (
    <div ref={containerRef} className="flex h-full flex-col gap-4">
      {/* Lock-screen preview */}
      <div className="rounded-2xl border border-white/10 bg-[linear-gradient(to_bottom,#1d201e,#121413)] px-4 pb-4 pt-5">
        <p className="text-center font-mono text-[10px] uppercase tracking-[0.18em] min-h-[1em] text-white/40" suppressHydrationWarning>{dateLabel}</p>
        <p className="mt-1 text-center text-[44px] font-light leading-none tracking-[-0.04em] text-white/90">{clock}</p>

        {/* Media notification */}
        <div className="mt-5 rounded-xl bg-white/[0.07] p-3">
          <div className="flex items-center gap-3">
            <div className="grid size-12 shrink-0 place-items-center rounded-lg bg-[radial-gradient(120%_120%_at_20%_15%,#646a66,transparent_60%),radial-gradient(120%_120%_at_85%_80%,#353a37,transparent_58%),#151716]">
              <LogoMark white className="size-7 opacity-90" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-semibold text-white">Harmonia Top Hits</p>
              <p className="truncate text-[11.5px] text-white/55">Direct stream · 320 kbps</p>
            </div>
            <span className="font-mono text-[9px] uppercase tracking-wider text-white/40">Harmonia</span>
          </div>

          <div className="mt-3 h-[3px] overflow-hidden rounded-full bg-white/12">
            <div
              className="h-full w-full origin-left rounded-full bg-white/80 transition-transform duration-1000 ease-linear will-change-transform"
              style={{ transform: `scaleX(${(elapsed / 600).toFixed(4)})` }}
            />
          </div>
          <div className="mt-1 flex justify-between font-mono text-[9px] tabular-nums text-white/45">
            <span>{mm}:{ss}</span>
            <span>10:00</span>
          </div>

          {/* Transport */}
          <div className="mt-1.5 flex items-center justify-center gap-7 text-white">
            <svg viewBox="0 0 24 24" className="size-5" aria-label="Previous" role="img">
              <rect x="5" y="5" width="2.4" height="14" className={glyph} />
              <path d="M19 5v14L9 12z" className={glyph} />
            </svg>
            <span className="grid size-10 place-items-center rounded-full bg-white text-black">
              <svg viewBox="0 0 24 24" className="size-5" aria-label="Pause" role="img">
                <rect x="6" y="5" width="4" height="14" rx="1" className={glyph} />
                <rect x="14" y="5" width="4" height="14" rx="1" className={glyph} />
              </svg>
            </span>
            <svg viewBox="0 0 24 24" className="size-5" aria-label="Next" role="img">
              <path d="M5 5v14l10-7z" className={glyph} />
              <rect x="16.6" y="5" width="2.4" height="14" className={glyph} />
            </svg>
          </div>
        </div>
      </div>

      {/* Session status */}
      <dl className="divide-y divide-white/[0.07] rounded-xl border border-white/[0.07] bg-white/[0.02] px-3.5">
        {STATUS.map(([k, v]) => (
          <div key={k} className="flex items-center justify-between py-2.5">
            <dt className="text-[12.5px] font-medium text-white/80">{k}</dt>
            <dd className="font-mono text-[10px] uppercase tracking-wider text-white/55">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}