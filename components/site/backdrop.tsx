'use client'

import { useEffect, useRef } from 'react'
import { useMotionPreference } from '@/components/motion-preference'

/**
 * Backdrop
 *
 * A softly lit black backdrop that carries the hero's dark fade through the page.
 * The pointer glow and drifting light respect the page's motion preference.
 */
export function Backdrop() {
  const { reduceMotion } = useMotionPreference()
  const containerRef = useRef<HTMLDivElement>(null)
  const spotlightRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)')

    let rafId: number | null = null
    let currentX = -1000
    let currentY = -1000
    let targetX = -1000
    let targetY = -1000
    let spotlightVisible = false
    let listenersAttached = false

    const tick = () => {
      currentX += (targetX - currentX) * 0.18
      currentY += (targetY - currentY) * 0.18

      if (spotlightRef.current) {
        spotlightRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`
      }

      if (Math.abs(targetX - currentX) > 0.4 || Math.abs(targetY - currentY) > 0.4) {
        rafId = requestAnimationFrame(tick)
      } else {
        rafId = null
      }
    }

    const handlePointerMove = (e: PointerEvent) => {
      targetX = e.clientX
      targetY = e.clientY

      if (!spotlightVisible && spotlightRef.current) {
        spotlightVisible = true
        spotlightRef.current.style.opacity = '1'
      }

      if (!rafId) {
        rafId = requestAnimationFrame(tick)
      }
    }

    const handlePointerLeave = () => {
      if (spotlightVisible && spotlightRef.current) {
        spotlightVisible = false
        spotlightRef.current.style.opacity = '0'
      }
    }

    const handleVisibility = () => {
      const hidden = document.hidden
      if (containerRef.current) {
        containerRef.current.dataset.paused = hidden ? 'true' : 'false'
      }
      if (hidden && rafId) {
        cancelAnimationFrame(rafId)
        rafId = null
      }
    }

    const syncListeners = () => {
      const shouldTrack = pointerQuery.matches && !reduceMotion
      if (shouldTrack && !listenersAttached) {
        listenersAttached = true
        window.addEventListener('pointermove', handlePointerMove, { passive: true })
        document.addEventListener('mouseleave', handlePointerLeave)
      } else if (!shouldTrack && listenersAttached) {
        listenersAttached = false
        window.removeEventListener('pointermove', handlePointerMove)
        document.removeEventListener('mouseleave', handlePointerLeave)
        if (rafId) {
          cancelAnimationFrame(rafId)
          rafId = null
        }
        handlePointerLeave()
      }
    }

    syncListeners()
    pointerQuery.addEventListener('change', syncListeners)
    document.addEventListener('visibilitychange', handleVisibility)

    return () => {
      pointerQuery.removeEventListener('change', syncListeners)
      document.removeEventListener('visibilitychange', handleVisibility)
      if (listenersAttached) {
        window.removeEventListener('pointermove', handlePointerMove)
        document.removeEventListener('mouseleave', handlePointerLeave)
      }
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [reduceMotion])

  return (
    <div
      ref={containerRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-50 overflow-hidden bg-[#050505]"
      style={{
        contain: 'strict',
        background: 'linear-gradient(145deg, #111212 0%, #080909 46%, #020202 100%)',
      }}
    >
      {/* ---------------- 1. Hardware-Accelerated Diffused Aurora Blobs (Zero Blur Filter Cost) ---------------- */}
      {/* Diffused light */}
      <div
        className="absolute -top-[10rem] right-[2%] h-[56rem] w-[56rem] rounded-full opacity-[0.38] sm:h-[66rem] sm:w-[66rem] animate-aurora-slow"
        style={{
          background:
            'radial-gradient(circle at center, rgba(255,255,255,0.1) 0%, rgba(180,190,184,0.04) 35%, transparent 72%)',
          willChange: 'transform',
          transform: 'translate3d(0, 0, 0)',
        }}
      />

      {/* Deeper tone at the edges */}
      <div
        className="absolute top-[6rem] right-[22%] h-[46rem] w-[54rem] rounded-full opacity-[0.34] sm:h-[54rem] sm:w-[62rem] animate-aurora-reverse"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(0,0,0,0.45) 0%, rgba(10,12,11,0.18) 38%, transparent 78%)',
          willChange: 'transform',
          transform: 'translate3d(0, 0, 0)',
        }}
      />

      {/* A soft neutral wash */}
      <div
        className="absolute top-[0rem] -right-[6rem] h-[36rem] w-[36rem] rounded-full opacity-[0.28] sm:h-[42rem] sm:w-[42rem] animate-aurora-pulse"
        style={{
          background:
            'radial-gradient(circle at center, rgba(255,255,255,0.1) 0%, rgba(190,200,194,0.04) 35%, transparent 70%)',
          willChange: 'transform',
          transform: 'translate3d(0, 0, 0)',
        }}
      />

      {/* Blob 4: Soft global wash across top */}
      <div
        className="absolute -top-[24rem] left-1/2 h-[50rem] w-[72rem] -translate-x-1/2 rounded-full"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(255,255,255,0.07) 0%, rgba(180,190,184,0.03) 35%, transparent 72%)',
        }}
      />

      {/* Interactive pointer light */}
      <div
        ref={spotlightRef}
        className="pointer-events-none fixed -left-[240px] -top-[240px] hidden h-[480px] w-[480px] rounded-full opacity-0 transition-opacity duration-300 ease-out [@media(hover:hover)_and_(pointer:fine)]:block"
        style={{
          background:
            'radial-gradient(circle, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.02) 45%, transparent 70%)',
          willChange: 'transform',
          transform: 'translate3d(-1000px, -1000px, 0)',
        }}
      />

      {/* Gentle edge falloff */}
      <div className="absolute inset-0 bg-[radial-gradient(125%_105%_at_50%_0%,transparent_50%,rgba(0,0,0,0.45)_100%)]" />
    </div>
  )
}
