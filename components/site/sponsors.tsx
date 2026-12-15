'use client'

import Image from 'next/image'
import { ArrowRight, Plus } from 'lucide-react'
import { SPONSOR_CONTACT_HREF } from '@/lib/site'
import { cn } from '@/lib/utils'

type SponsorSlot =
  | {
      id: string
      open: true
    }
  | {
      id: string
      open?: false
      name: string
      tagline: string
      href: string
      logoSrc: string
      logoAlt?: string
    }

const SPONSOR_SLOTS: SponsorSlot[] = [
  { id: 'slot-1', open: true },
  { id: 'slot-2', open: true },
]

export function SponsorCard({ className }: { className?: string }) {
  return (
    <div
      id="sponsors"
      aria-label="Sponsors"
      className={cn(
        'relative w-full overflow-hidden rounded-2xl border border-white/30 bg-black/25 backdrop-blur-md',
        'shadow-[0_20px_50px_-18px_rgba(4,14,28,0.65)]',
        className,
      )}
    >
      {/* Subtle top-edge specular sheen matching GlassCard */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
      />

      <div className="border-b border-white/20 px-4 py-2.5 sm:px-5">
        <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-white/75">
          Sponsored by
        </p>
      </div>

      <div className="grid grid-cols-1 divide-y divide-white/20 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
        {SPONSOR_SLOTS.map((slot) => (
          <SponsorTile key={slot.id} slot={slot} />
        ))}
      </div>
    </div>
  )
}

function SponsorTile({ slot }: { slot: SponsorSlot }) {
  const isOpen = Boolean(slot.open)
  const title = slot.open ? 'Your brand here' : slot.name
  const description = slot.open ? 'This slot is open · Contact me' : slot.tagline
  const href = slot.open ? SPONSOR_CONTACT_HREF : slot.href

  return (
    <a
      href={href}
      {...(isOpen
        ? { 'aria-label': 'Your brand here — this sponsor slot is open, contact me' }
        : { target: '_blank', rel: 'noopener noreferrer' })}
      className="group flex items-center gap-3 px-4 py-3.5 transition-colors duration-200 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white sm:py-4"
    >
      <span
        aria-hidden={isOpen || undefined}
        className={cn(
          'flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border transition-colors duration-200',
          isOpen
            ? 'border-dashed border-white/40 bg-white/[0.06] text-white/80 group-hover:border-white/70 group-hover:bg-white/[0.12] group-hover:text-white'
            : 'border-white/25 bg-black/30',
        )}
      >
        {slot.open ? (
          <Plus className="size-4" />
        ) : (
          <Image
            src={slot.logoSrc}
            alt={slot.logoAlt ?? slot.name}
            width={40}
            height={40}
            className="size-full object-cover"
          />
        )}
      </span>

      <div className="min-w-0 flex-1">
        <p className="text-[14px] font-semibold leading-tight tracking-[-0.015em] text-white">
          {title}
        </p>
        <p className="mt-0.5 text-[12px] leading-snug text-white/75">
          {description}
        </p>
      </div>

      <ArrowRight
        aria-hidden="true"
        className="size-3.5 shrink-0 text-white/65 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white"
      />
    </a>
  )
}
