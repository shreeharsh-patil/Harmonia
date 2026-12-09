'use client'

import { ArrowDownToLine, Github, Star } from 'lucide-react'
import { LogoWordmark } from '@/components/ui/logo'
import { LiveMetric } from '@/components/ui/live-metric'
import { useTelemetry } from '@/components/telemetry-provider'
import { REPO_URL, resolveDownload } from '@/lib/github'

export function Nav() {
  const { data } = useTelemetry()
  const download = resolveDownload(data?.latest ?? null)

  return (
    <header className="absolute inset-x-0 top-0 z-40 px-4 pt-5 sm:px-10 sm:pt-7">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 sm:gap-4">
        <a href="#top" aria-label="Harmonia home" className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
          <LogoWordmark white />
        </a>
        <nav aria-label="Main navigation" className="flex items-center gap-2 text-sm font-medium text-white/90 sm:gap-8">
          <a href="#features" className="hidden transition hover:text-white sm:inline">Features</a>
          <a href="#listening-room" className="hidden transition hover:text-white md:inline">Listening room</a>
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Star Harmonia on GitHub${data?.repo?.stars != null ? `, ${data.repo.stars} stars` : ''}`}
            className="relative inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-white/35 bg-black/25 text-xs text-white transition hover:bg-black/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:h-10 sm:w-auto sm:gap-2 sm:px-4 sm:text-sm"
          >
            <Github className="size-4 sm:size-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Star on GitHub</span>
            <span className="absolute -right-1 -top-1 grid size-4 place-items-center rounded-full border border-[#17365c] bg-white text-[#17365c] sm:static sm:flex sm:size-auto sm:items-center sm:gap-1 sm:rounded-none sm:border-0 sm:bg-transparent sm:font-mono sm:text-xs sm:text-white/85">
              <Star className="size-2.5 fill-current sm:size-3" aria-hidden="true" />
              <span className="hidden sm:inline">
                <LiveMetric value={data?.repo?.stars ?? null} digits={1} separator={false} />
              </span>
            </span>
          </a>
          <a
            href={download.url}
            download={download.isDirect ? download.fileName ?? 'Harmonia-mobile.apk' : undefined}
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/45 bg-black/25 px-3 text-xs text-white transition hover:bg-black/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-4 sm:text-sm"
          >
            <ArrowDownToLine className="size-3.5" aria-hidden="true" />
            Get the app
          </a>
        </nav>
      </div>
    </header>
  )
}
