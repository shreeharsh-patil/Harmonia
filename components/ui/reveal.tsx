'use client'

import { motion, type Variants } from 'framer-motion'
import { cn } from '@/lib/utils'

/** Shared smooth easing transition — optimized for 120 FPS scrolling without JS spring physics overhead. */
export const SPRING = { duration: 0.45, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }

type RevealProps = {
  children: React.ReactNode
  className?: string
  /** Seconds of delay before this element animates in. */
  delay?: number
  /** Travel distance in px along the reveal axis. */
  distance?: number
  direction?: 'up' | 'down' | 'left' | 'right'
  as?: 'div' | 'section' | 'span' | 'li' | 'header' | 'footer'
}

/**
 * Scroll-triggered reveal with hardware-accelerated transform & opacity physics.
 * Guarantees zero hydration mismatch by keeping initial variant properties identical across SSR and client.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  distance = 24,
  direction = 'up',
  as = 'div',
}: RevealProps) {
  const MotionTag = motion[as]

  const offset =
    direction === 'up'
      ? { y: distance }
      : direction === 'down'
        ? { y: -distance }
        : direction === 'left'
          ? { x: distance }
          : { x: -distance }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.05, margin: '0px 0px -20px 0px' }}
      transition={{ ...SPRING, delay }}
    >
      {children}
    </MotionTag>
  )
}

/**
 * Parent that staggers its `<RevealItem>` children.
 */
export function RevealGroup({
  children,
  className,
  stagger = 0.08,
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  stagger?: number
  delay?: number
}) {
  const variants: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  }

  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.05, margin: '0px 0px -20px 0px' }}
    >
      {children}
    </motion.div>
  )
}

/**
 * Child item in a RevealGroup.
 * Pure transform & opacity only — no filter: blur() to ensure butter-smooth 60/120 FPS scrolling on mobile and desktop.
 */
export function RevealItem({
  children,
  className,
  distance = 20,
}: {
  children: React.ReactNode
  className?: string
  distance?: number
}) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: distance },
        show: { opacity: 1, y: 0, transition: SPRING },
      }}
    >
      {children}
    </motion.div>
  )
}

/** Section heading block used by every major section for vertical rhythm. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  onLight = false,
  className,
}: {
  eyebrow?: string
  title: React.ReactNode
  description?: React.ReactNode
  align?: 'center' | 'left'
  onLight?: boolean
  className?: string
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-4',
        align === 'center' ? 'mx-auto max-w-2xl text-center items-center' : 'items-start',
        className,
      )}
    >
      {eyebrow ? (
        <Reveal>
          <span className={cn('inline-flex items-center gap-2 font-mono text-[10.5px] tracking-[0.2em] uppercase', onLight ? 'text-black/55' : 'text-white/65')}>
            {eyebrow}
          </span>
        </Reveal>
      ) : null}

      <Reveal delay={0.06}>
        <h2 className={cn('text-balance text-4xl font-medium tracking-[-0.05em] sm:text-5xl md:leading-[1.08]', onLight ? 'text-[#151715]' : 'text-gradient-soft')}>
          {title}
        </h2>
      </Reveal>

      {description ? (
        <Reveal delay={0.12}>
          <p
            className={cn(
              'text-pretty text-base leading-relaxed',
              onLight ? 'text-black/65' : 'text-white/70',
              align === 'center' && 'mx-auto max-w-xl',
            )}
          >
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  )
}
