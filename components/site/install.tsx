'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { GlassCard } from '@/components/ui/glass-card'
import { MagneticButton } from '@/components/ui/magnetic-button'
import { SectionHeading, Reveal } from '@/components/ui/reveal'
import { useTelemetry } from '@/components/telemetry-provider'
import { ApkCheck } from '@/components/site/apk-check'
import { formatBytes, resolveDownload } from '@/lib/github'
import { cn } from '@/lib/utils'

const STEPS = [
  {
    title: 'Choose your APK',
    body: 'Choose Universal if you are unsure of your phone’s processor. Wait until your browser marks the download complete before opening it.',
    detail: 'Check the file below if the download stalls.',
  },
  {
    title: 'Allow the installer',
    body: 'Android will ask you to permit installs from whichever app you downloaded with. Enable "Install unknown apps" for your browser or file manager, then confirm.',
    detail: 'Settings → Apps → Special access → Install unknown apps.',
  },
  {
    title: 'Press play',
    body: 'Stream from multiple free sources, sync lyrics, and play local music immediately. 100% free providers — no subscriptions, no ads, and no Spotify keys needed.',
    detail: 'Zero subscriptions. Nothing is upsold.',
  },
]

export function Install() {
  const { data } = useTelemetry()
  const [active, setActive] = useState(0)
  const download = resolveDownload(data?.latest ?? null)
  const latest = data?.latest
  const arm = latest?.arm64Apk

  return (
    <section id="install" className="light-section relative scroll-mt-28 bg-paper px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          onLight
          eyebrow="Sideloading"
          title="Install Harmonia on Android"
          description="Download the signed APK and open it from your browser’s Downloads list."
        />

        <div className="mt-14 grid grid-cols-1 gap-3.5 md:grid-cols-3">
          {STEPS.map((step, i) => {
            const isActive = active === i
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ type: 'spring', stiffness: 100, damping: 20, delay: i * 0.1 }}
                onMouseEnter={() => setActive(i)}
                onFocusCapture={() => setActive(i)}
              >
                <GlassCard
                  className={cn(
                    'h-full transition-colors duration-500',
                    isActive && 'border-black/20',
                  )}
                >
                  <div className="flex h-full flex-col p-6">
                    <span
                      className={cn(
                        'font-mono text-[2rem] font-bold leading-none tracking-tighter transition-colors duration-500',
                        isActive ? 'text-black/40' : 'text-black/15',
                      )}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>

                    <h3 className="mt-5 text-[16.5px] font-semibold tracking-[-0.02em] text-[#151715]">
                      {step.title}
                    </h3>

                    <p className="mt-2.5 text-pretty text-[15px] leading-relaxed text-black/70 sm:text-base">
                      {step.body}
                    </p>

                    <p className="mt-auto pt-5 font-mono text-xs uppercase leading-relaxed tracking-[0.08em] text-black/55">
                      {step.detail}
                    </p>

                    {/* Progress rail — fills on the active card (GPU scaleX). */}
                    <div className="mt-4 h-px w-full overflow-hidden bg-black/10">
                      <motion.div
                        className="h-full w-full origin-left bg-black/70 will-change-transform"
                        initial={false}
                        animate={{ scaleX: isActive ? 1 : 0 }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            )
          })}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-10 flex flex-col items-center gap-3">
            <div className="flex flex-wrap justify-center gap-3">
              <MagneticButton variant="dark" href={download.url} download={download.fileName ?? true}>
                Universal APK · {download.size}
              </MagneticButton>
              {arm && (
                <MagneticButton variant="primary" href={arm.downloadUrl} download={arm.name}>
                  ARM64 APK · {formatBytes(arm.size)}
                </MagneticButton>
              )}
            </div>
            <p className="text-center text-sm text-black/70">
              {latest?.tag} {arm && '· ARM64 is for 64-bit ARM phones only.'}
            </p>
          </div>
        </Reveal>
        {latest && <ApkCheck release={latest} />}
      </div>
    </section>
  )
}
