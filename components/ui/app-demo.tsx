'use client'

import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useMotionPreference } from '@/components/motion-preference'

/**
 * The real app, running.
 */
export function AppDemo({ className }: { className?: string }) {
  const { reduceMotion } = useMotionPreference()
  const wrapperRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const manuallyPausedRef = useRef(false)
  const [paused, setPaused] = useState(true)

  useEffect(() => {
    const wrapper = wrapperRef.current
    const video = videoRef.current
    if (!video) return

    const sync = () => setPaused(video.paused)

    video.addEventListener('play', sync)
    video.addEventListener('playing', sync)
    video.addEventListener('pause', sync)
    sync()

    let inView = true

    if (!reduceMotion) {
      void video.play().then(sync, sync)
    }

    // Resource optimization: Pause video playback and float animation when off-screen or tab hidden
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return
        inView = entry.isIntersecting
        if (wrapper) {
          wrapper.dataset.inView = inView ? 'true' : 'false'
        }
        if (inView && !reduceMotion && !document.hidden && !manuallyPausedRef.current) {
          void video.play().catch(() => {})
        } else {
          video.pause()
        }
      },
      { threshold: 0.15 },
    )
    io.observe(video)

    const handleVisibility = () => {
      if (wrapper) {
        wrapper.dataset.paused = document.hidden ? 'true' : 'false'
      }
      if (document.hidden) {
        video.pause()
      } else if (inView && !reduceMotion && !manuallyPausedRef.current) {
        void video.play().catch(() => {})
      }
    }
    document.addEventListener('visibilitychange', handleVisibility)

    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', handleVisibility)
      video.removeEventListener('play', sync)
      video.removeEventListener('playing', sync)
      video.removeEventListener('pause', sync)
    }
  }, [reduceMotion])

  // The cap matches the hero's demo column exactly, so on large screens the
  // video fills that column with no side gap, and on small ones it simply
  // centres rather than growing into a full-width portrait wall.
  return (
    <div
      ref={wrapperRef}
      className={cn('relative mx-auto w-full max-w-[330px] transform-gpu', className)}
    >
      {/* Soft sky-blue ambient backlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-8 -z-10 rounded-[56px] bg-[radial-gradient(ellipse_at_center,rgba(139,205,255,0.28)_0%,rgba(56,132,230,0.14)_45%,transparent_72%)] opacity-80"
        style={{ contain: 'paint' }}
      />

      <div className="relative overflow-hidden rounded-[34px] border border-white/25 bg-surface shadow-[0_50px_100px_-30px_rgba(0,15,45,0.8),0_0_35px_-8px_rgba(120,190,255,0.25)]">
        {/* Specular edge sheen on top glass */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"
        />

        <video
          ref={videoRef}
          poster="/harmonia-demo-poster.jpg"
          width={540}
          height={960}
          loop
          muted
          playsInline
          preload="metadata"
          aria-label="Harmonia Mobile playing audio with synchronized lyrics and responsive mobile UI"
          className="block w-full"
        >
          <source src="/harmonia-demo.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Shown whenever the video is not running — reduced motion, blocked
          autoplay, or the visitor paused it themselves. */}
      {paused ? (
        <button
          type="button"
          onClick={() => {
            manuallyPausedRef.current = false
            void videoRef.current?.play().catch(() => {})
          }}
          className="absolute inset-0 grid place-items-center rounded-[34px] bg-black/35 transition-colors hover:bg-black/25"
          aria-label="Play the Harmonia Mobile demo"
        >
          <span className="grid size-14 place-items-center rounded-full bg-white text-canvas shadow-[0_8px_30px_-6px_rgba(0,0,0,0.6)]">
            <Play className="ml-0.5 size-5 fill-current" aria-hidden />
          </span>
        </button>
      ) : null}

      {!paused ? (
        <button
          type="button"
          onClick={() => {
            manuallyPausedRef.current = true
            videoRef.current?.pause()
          }}
          className="absolute bottom-3 right-3 z-30 inline-flex min-h-10 items-center gap-2 rounded-full border border-white/20 bg-black/75 px-3.5 text-[13px] font-medium text-white shadow-lg backdrop-blur-md transition-colors hover:bg-black/90 focus-visible:outline-white"
          aria-label="Pause the Harmonia Mobile demo"
        >
          <Pause className="size-3.5 fill-current" aria-hidden />
          Pause preview
        </button>
      ) : null}
    </div>
  )
}
