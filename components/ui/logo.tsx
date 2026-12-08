'use client'

import Image from 'next/image'
import { cn } from '@/lib/utils'

/**
 * The shipped Harmonia logo artwork and icon.
 */

/**
 * The mark on its own, for anywhere a small Harmonia icon is needed.
 */
export function LogoMark({ className, white = false }: { className?: string; white?: boolean }) {
  return (
    <Image
      src={white ? '/harmonia-mark-white.svg' : '/harmonia-icon.png'}
      alt="Harmonia"
      width={192}
      height={192}
      unoptimized
      className={cn('size-7 shrink-0 object-contain', !white && 'rounded-lg', className)}
    />
  )
}

/**
 * The full lockup — mark plus wordmark — for the header and footer.
 */
export function LogoWordmark({ className, white = false, dark = false }: { className?: string; white?: boolean; dark?: boolean }) {
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <Image
        src={white ? '/harmonia-mark-white.svg' : '/harmonia-icon.png'}
        alt=""
        width={192}
        height={192}
        priority
        unoptimized={white}
        className={cn('size-8 shrink-0 object-contain', !white && 'rounded-lg shadow-sm', dark && 'brightness-0')}
      />
      <span className={cn('font-sans text-xl font-bold tracking-tight', dark ? 'text-[#151715]' : 'text-white')}>Harmonia</span>
    </div>
  )
}
