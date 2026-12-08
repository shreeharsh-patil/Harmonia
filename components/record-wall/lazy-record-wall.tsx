'use client'

import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'

function RoomPlaceholder() {
  return (
    <div className="relative h-[clamp(420px,56vw,760px)] overflow-hidden rounded-[18px] bg-[#e9e9ec] shadow-[0_24px_70px_-35px_rgba(0,0,0,0.32),0_0_0_1px_rgba(0,0,0,0.08)]">
      <img
        src="/record-room.webp"
        alt="Minimalist white living room with a low shelf along the back wall"
        className="h-full w-full object-cover"
        loading="lazy"
        decoding="async"
      />
    </div>
  )
}

const RecordWallExperience = dynamic(
  () => import('./record-wall-experience').then((module) => module.RecordWallExperience),
  { loading: RoomPlaceholder },
)

export function LazyRecordWall() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [nearViewport, setNearViewport] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    if (!('IntersectionObserver' in window)) {
      setNearViewport(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setNearViewport(true)
          observer.disconnect()
        }
      },
      { rootMargin: '1500px 0px' },
    )
    observer.observe(container)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={containerRef}>
      {nearViewport ? <RecordWallExperience /> : <RoomPlaceholder />}
    </div>
  )
}
