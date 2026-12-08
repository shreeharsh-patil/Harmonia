'use client'

import { useRef, useState, type ReactNode } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'secondary' | 'ghost' | 'dark'

const VARIANTS: Record<Variant, string> = {
  primary:
    'bg-white text-[#111312] font-semibold transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_25px_-5px_rgba(255,255,255,0.22)] active:translate-y-0',
  secondary:
    'border border-white/25 bg-white/10 text-white/90 transition-[background-color,border-color,color,box-shadow] duration-200 hover:border-white/45 hover:bg-white/20 hover:text-white',
  ghost:
    'text-white/60 hover:text-white hover:bg-white/[0.05] transition-colors duration-200',
  dark:
    'bg-[#171917] text-white font-semibold transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_25px_-5px_rgba(0,0,0,0.22)] active:translate-y-0',
}

type MagneticButtonProps = {
  children: ReactNode
  href?: string
  onClick?: () => void
  variant?: Variant
  className?: string
  /** Max px the button leans toward the cursor. 0 disables the magnet. */
  strength?: number
  external?: boolean
  download?: boolean | string
  'aria-label'?: string
}

/**
 * CTA with coupled cursor effects.
 */
export function MagneticButton({
  children,
  href,
  onClick,
  variant = 'primary',
  className,
  strength = 6,
  external,
  download,
  'aria-label': ariaLabel,
}: MagneticButtonProps) {
  const wrapRef = useRef<HTMLSpanElement>(null)
  const rectRef = useRef<{ left: number; top: number; width: number; height: number } | null>(null)
  const [hovered, setHovered] = useState(false)

  // Magnet offset.
  const x = useSpring(0, { stiffness: 220, damping: 18, mass: 0.4 })
  const y = useSpring(0, { stiffness: 220, damping: 18, mass: 0.4 })

  // Pointer position for the radial highlight, in element-local px.
  const px = useMotionValue(-200)
  const py = useMotionValue(-200)
  const highlight = useMotionTemplate`radial-gradient(150px circle at ${px}px ${py}px, ${
    variant === 'primary' ? 'rgba(0,0,0,0.16)' : 'rgba(255,255,255,0.14)'
  }, transparent 70%)`

  function handleEnter(e: React.PointerEvent<HTMLSpanElement>) {
    if (e.pointerType === 'touch') return
    const el = wrapRef.current
    if (el) {
      const r = el.getBoundingClientRect()
      rectRef.current = { left: r.left, top: r.top, width: r.width, height: r.height }
    }
    setHovered(true)
  }

  function handleMove(e: React.PointerEvent<HTMLSpanElement>) {
    if (e.pointerType === 'touch') return
    const rect = rectRef.current
    if (!rect || rect.width === 0 || rect.height === 0) return
    const localX = e.clientX - rect.left
    const localY = e.clientY - rect.top

    px.set(localX)
    py.set(localY)

    if (strength === 0) return
    // Normalize to -1..1 from the element centre, then scale to `strength` px.
    const nx = (localX / rect.width - 0.5) * 2
    const ny = (localY / rect.height - 0.5) * 2
    x.set(nx * strength)
    y.set(ny * strength)
  }

  function handleLeave() {
    rectRef.current = null
    setHovered(false)
    px.set(-200)
    py.set(-200)
    x.set(0)
    y.set(0)
  }

  const surface = cn(
    'group/btn relative z-10 inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl',
    'px-6 py-3 text-sm select-none w-full h-full',
    'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/80',
    VARIANTS[variant],
    className,
  )

  const inner = (
    <>
      {/* Pointer-tracking specular highlight (clipped by this element). */}
      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: highlight }}
      />
      <span className="relative z-10 inline-flex items-center gap-2 whitespace-nowrap">
        {children}
      </span>
    </>
  )

  const isDownload = Boolean(download)
  const isExternal = Boolean(external) && !isDownload

  const control = href ? (
    <a
      href={href}
      aria-label={ariaLabel}
      className={surface}
      {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...(isDownload ? { download: typeof download === 'string' ? download : '' } : {})}
    >
      {inner}
    </a>
  ) : (
    <button type="button" onClick={onClick} aria-label={ariaLabel} className={surface}>
      {inner}
    </button>
  )

  return (
    <motion.span
      ref={wrapRef}
      className="relative inline-flex isolate"
      style={{ x, y }}
      onPointerMove={handleMove}
      onPointerEnter={handleEnter}
      onPointerLeave={handleLeave}
      whileTap={{ scale: 0.97 }}
    >
      {/* Ambient halo behind the primary CTA — radial gradient, zero filter blur cost. */}
      {variant === 'primary' ? (
        <span
          aria-hidden
          className={cn(
            'pointer-events-none absolute -inset-3 rounded-full transition-opacity duration-500',
            // Driven by state, not `group-hover:`: the pointer handlers live on
            // this wrapper, and there is no `group` ancestor to hover.
            hovered ? 'opacity-40' : 'opacity-20',
          )}
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.12) 48%, transparent 72%)',
          }}
        />
      ) : null}
      {control}
    </motion.span>
  )
}
