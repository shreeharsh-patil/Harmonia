'use client'

import { ArrowDownToLine } from 'lucide-react'
import { LogoWordmark } from '@/components/ui/logo'
import { useTelemetry } from '@/components/telemetry-provider'
import { resolveDownload } from '@/lib/github'

export function Nav() {
  const { data } = useTelemetry()
  const download = resolveDownload(data?.latest ?? null)

  return (
    <header className="absolute inset-x-0 top-0 z-40 px-5 pt-5 sm:px-10 sm:pt-7">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4">
        <a href="#top" aria-label="Harmonia home" className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
          <LogoWordmark white />
        </a>
        <nav aria-label="Main navigation" className="flex items-center gap-5 text-sm font-medium text-white/90 sm:gap-8">
          <a href="#features" className="hidden transition hover:text-white sm:inline">Features</a>
          <a href="#listening-room" className="hidden transition hover:text-white md:inline">Listening room</a>
          <a
            href={download.url}
            download={download.isDirect ? download.fileName ?? 'Harmonia-mobile.apk' : undefined}
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/45 bg-white/10 px-4 text-xs text-white backdrop-blur-md transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-sm"
          >
            <ArrowDownToLine className="size-3.5" aria-hidden="true" />
            Get the app
          </a>
        </nav>
      </div>
    </header>
  )
}
