const HIGHLIGHTS = [
  { label: 'Stream freely', detail: 'Multiple free sources' },
  { label: 'Follow along', detail: 'Time-synced lyrics' },
  { label: 'Take it with you', detail: 'Offline & local playback' },
]

export function Showcase() {
  return (
    <section id="experience" className="relative scroll-mt-12 overflow-hidden px-6 py-24 sm:py-32">
      <div aria-hidden="true" className="hero-transition-out" />
      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1fr_0.85fr] lg:gap-24">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/65">Meet Harmonia</p>
          <h2 className="mt-5 max-w-[13ch] text-balance text-4xl font-medium leading-[1.08] tracking-[-0.05em] text-white sm:text-6xl">
            All your music. One beautiful place.
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-white/75 sm:text-lg">
            From a new discovery to an old favorite, Harmonia brings your listening together in a player that feels like yours.
          </p>
          <a href="#features" className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-white/80 transition hover:text-white">
            Explore all features <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className="grid gap-3">
          {HIGHLIGHTS.map(({ label, detail }, index) => (
            <div key={label} className="glass flex items-center gap-4 rounded-2xl p-5 sm:p-6">
              <span aria-hidden="true" className="w-8 shrink-0 font-mono text-sm tracking-wider text-white/50">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-base font-semibold text-white">{label}</p>
                <p className="mt-1 text-sm text-white/70">{detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
