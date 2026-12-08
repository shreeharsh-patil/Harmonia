'use client'

import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'

type MotionPreference = {
  reduceMotion: boolean
  systemReduced: boolean
  motionOverride: boolean
  setMotionOverride: (enabled: boolean) => void
}

const MotionPreferenceContext = createContext<MotionPreference>({
  reduceMotion: true,
  systemReduced: false,
  motionOverride: false,
  setMotionOverride: () => {},
})

const STORAGE_KEY = 'harmonia-motion-override'

export function MotionPreferenceProvider({ children }: { children: React.ReactNode }) {
  const [systemReduced, setSystemReduced] = useState(true)
  const [motionOverride, setOverride] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncSystem = () => setSystemReduced(query.matches)
    syncSystem()
    try {
      setOverride(window.localStorage.getItem(STORAGE_KEY) === 'on')
    } catch {
      // The toggle still works for this visit if storage is unavailable.
    }
    query.addEventListener('change', syncSystem)
    return () => query.removeEventListener('change', syncSystem)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.motion = motionOverride ? 'on' : 'system'
    return () => { delete document.documentElement.dataset.motion }
  }, [motionOverride])

  const setMotionOverride = useCallback((enabled: boolean) => {
    setOverride(enabled)
    try {
      if (enabled) window.localStorage.setItem(STORAGE_KEY, 'on')
      else window.localStorage.removeItem(STORAGE_KEY)
    } catch {
      // Keep the in-memory preference if storage is unavailable.
    }
  }, [])

  const reduceMotion = systemReduced && !motionOverride
  return (
    <MotionPreferenceContext.Provider value={{ reduceMotion, systemReduced, motionOverride, setMotionOverride }}>
      <MotionConfig reducedMotion={reduceMotion ? 'always' : 'never'}>
        {children}
      </MotionConfig>
    </MotionPreferenceContext.Provider>
  )
}

export function useMotionPreference() {
  return useContext(MotionPreferenceContext)
}
