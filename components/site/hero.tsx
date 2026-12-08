'use client'

import { useEffect, useRef } from 'react'
import { ArrowDownToLine, ArrowDownRight } from 'lucide-react'
import { useTelemetry } from '@/components/telemetry-provider'
import { useMotionPreference } from '@/components/motion-preference'
import { resolveDownload } from '@/lib/github'

export function Hero() {
  const { data } = useTelemetry()
  const videoRef = useRef<HTMLVideoElement>(null)
  const { reduceMotion } = useMotionPreference()
  const download = resolveDownload(data?.latest ?? null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    let inView = false
    const syncPlayback = () => {
      if (reduceMotion || document.hidden || !inView) {
        video.pause()
      } else {
        void video.play().catch(() => {})
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = Boolean(entry?.isIntersecting)
      syncPlayback()
    })
    observer.observe(video)
    document.addEventListener('visibilitychange', syncPlayback)
    syncPlayback()

    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', syncPlayback)
      video.pause()
    }
  }, [reduceMotion])

  return (
    <section id="top" className="promo-hero relative isolate flex flex-col overflow-hidden text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[#17365c] bg-cover bg-center"
        style={{ backgroundImage: "url('/listening-hero-poster-optimized.webp')" }}
      >
        <video
          ref={videoRef}
          className="hero-video h-full w-full object-cover"
          muted
          loop
          playsInline
          preload="metadata"
          poster="/listening-hero-poster-optimized.webp"
        >
          <source src="/listening-hero-optimized.mp4" type="video/mp4" />
        </video>
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(4,14,28,0.43)_0%,rgba(4,15,25,0.20)_48%,rgba(3,12,9,0.56)_100%)]" />
      <div aria-hidden="true" className="hero-transition" />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] flex-1 px-6 pb-16 pt-28 sm:px-10 sm:pt-32 lg:px-16 lg:pt-40">
        <div className="hero-copy flex flex-col items-start text-left">
        <p className="hero-enter font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-white/80 sm:text-xs">
          Free music. Made for Android.
        </p>
        <h1 className="hero-enter mt-4 text-[clamp(2.75rem,4.8vw,4.65rem)] font-medium leading-[1.02] tracking-[-0.055em] [animation-delay:100ms] sm:mt-5">
          Your music,<br />your way.
        </h1>
        <p className="hero-enter mt-4 max-w-[25rem] text-pretty text-sm leading-relaxed text-white/90 [animation-delay:200ms] sm:mt-5 sm:text-base lg:text-lg">
          Stream, sing along, and take your favorites offline. A little more freedom for everything you love to hear.
        </p>
        <div className="hero-enter mt-6 flex flex-wrap items-center gap-2 [animation-delay:300ms] sm:mt-8 sm:gap-3">
          <a
            href={download.url}
            download={download.isDirect ? download.fileName ?? 'Harmonia-mobile.apk' : undefined}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-white px-4 text-xs font-semibold text-[#101b18] shadow-lg shadow-black/10 transition hover:-translate-y-0.5 hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:min-h-12 sm:px-5 sm:text-sm"
          >
            <ArrowDownToLine className="size-4" aria-hidden="true" />
            <span className="sm:hidden">{download.isDirect ? 'Download APK' : 'View releases'}</span>
            <span className="hidden sm:inline">{download.isDirect ? 'Download for Android' : 'View Android releases'}</span>
          </a>
          <a
            href="#experience"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/40 bg-white/10 px-4 text-xs font-medium text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:min-h-12 sm:px-5 sm:text-sm"
          >
            <span className="sm:hidden">Explore</span>
            <span className="hidden sm:inline">Explore Harmonia</span>
            <ArrowDownRight className="size-4" aria-hidden="true" />
          </a>
        </div>
        <p className="hero-enter mt-4 text-xs text-white/75 [animation-delay:400ms]">
          Android 8.0+ · No ads · No subscriptions
        </p>
        </div>
      </div>
    </section>
  )
}
