'use client'

import { createContext, useContext } from 'react'
import { MotionPreferenceProvider } from '@/components/motion-preference'
import type { Telemetry } from '@/lib/github'

type TelemetryState = {
  data: Telemetry | null
  /** True only while we have no data at all — this is what gates skeletons. */
  loading: boolean
}

const TelemetryContext = createContext<TelemetryState>({ data: null, loading: true })

/**
 * Distributes ISR-cached GitHub telemetry to every client island on the page.
 * The page is revalidated on the server, so polling `/api/github` from each
 * browser tab only adds function traffic without making the current page more
 * accurate than its already-rendered snapshot.
 */
export function TelemetryProvider({
  initial,
  children,
}: {
  initial: Telemetry | null
  children: React.ReactNode
}) {
  return (
    <MotionPreferenceProvider>
      <TelemetryContext.Provider value={{ data: initial, loading: initial === null }}>
        {children}
      </TelemetryContext.Provider>
    </MotionPreferenceProvider>
  )
}

export function useTelemetry() {
  return useContext(TelemetryContext)
}

/**
 * Convenience reader for a single repo metric.
 *
 * Returns `null` while unavailable so callers render a skeleton rather than a
 * misleading `0`.
 */
export function useMetric(key: 'stars' | 'forks' | 'openIssues' | 'watchers'): number | null {
  const { data } = useTelemetry()
  return data?.repo?.[key] ?? null
}
