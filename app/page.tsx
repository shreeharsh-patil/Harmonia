import Image from 'next/image'
import { ArrowDown, ArrowDownToLine, ArrowRight, ArrowUpRight, Github } from 'lucide-react'
import { ISSUES_URL, LATEST_APK_URL, RELEASES_URL, REPO_URL, formatBytes, getTelemetry } from '@/lib/github'
import type { Release } from '@/lib/github'
import { MIN_ANDROID, SITE_NAME, SITE_URL } from '@/lib/site'
import lyrics from '@/video-project/assets/screen-lyrics-synced.png'
import search from '@/video-project/assets/screen-search-browse.png'
import library from '@/video-project/assets/screen-library-cards.png'
import styles from './home.module.css'

export const revalidate = 300

function Brand() {
  return (
    <a href="#top" className={styles.brand} aria-label="Harmonia home">
      <Image src="/harmonia-icon.png" alt="" width={32} height={32} unoptimized />
      Harmonia
    </a>
  )
}

function ReleaseRow({ release, latest }: { release: Release; latest: boolean }) {
  const date = release.publishedAt ? new Date(release.publishedAt) : null
  return (
    <li className={styles.releaseRow}>
      <span className={styles.releaseTag}>{release.tag}{latest && <small>Latest</small>}</span>
      {date && Number.isFinite(date.valueOf()) && (
        <time dateTime={release.publishedAt!}>
          {new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' }).format(date)}
        </time>
      )}
      <a href={release.htmlUrl} aria-label={`Release notes for ${release.tag}`}>
        Release notes <ArrowUpRight size={15} aria-hidden />
      </a>
    </li>
  )
}

export default async function Page() {
  const telemetry = await getTelemetry()
  // During an API outage the moving public link is safer than labelling a
  // bundled historical fallback as the current Android build.
  const releases = telemetry.degraded ? [] : telemetry.releases.filter((r) => !r.prerelease && r.apk)
  const latest = releases[0] ?? null
  const downloadUrl = latest?.apk?.downloadUrl ?? LATEST_APK_URL

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: SITE_NAME,
    applicationCategory: 'MultimediaApplication',
    operatingSystem: `Android ${MIN_ANDROID}+`,
    url: SITE_URL,
    description: 'A free Android music player with synced lyrics, offline listening and lock-screen playback controls.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    author: { '@type': 'Person', name: 'Shreeharsh Patil', url: 'https://github.com/shreeharsh-patil' },
    ...(latest && { softwareVersion: latest.tag }),
    downloadUrl,
  }

  const downloadButton = (
    <a className={styles.primary} href={downloadUrl}>
      <ArrowDownToLine size={19} aria-hidden /> Download APK
    </a>
  )

  return (
    <div className={styles.site} id="top">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <header className={styles.header}>
        <nav className={styles.nav} aria-label="Main">
          <Brand />
          <div className={styles.navLinks}>
            <a href="#features">Features</a>
            <a href="#releases">Releases</a>
            <a href={REPO_URL} className={styles.github}><Github size={17} aria-hidden /> GitHub</a>
          </div>
          <a href="#install" className={styles.navInstall}>Install guide <ArrowUpRight size={15} aria-hidden /></a>
        </nav>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroCopy}>
            <p className={styles.kicker}><span /> Music player for Android</p>
            <h1 id="hero-title">Stream it.<br /><em>Keep it.</em></h1>
            <p className={styles.intro}>Discover music, follow the lyrics, and take your library offline. Harmonia is free, with no ads or subscription.</p>
            <div className={styles.heroActions}>
              {downloadButton}
              <a className={styles.textLink} href="#features">See the app <ArrowDown size={16} aria-hidden /></a>
            </div>
            <p className={styles.buildInfo}>
              Android {MIN_ANDROID}+
              {latest && <> <span aria-hidden>·</span> {latest.tag}</>}
              {latest?.apk?.size ? <> <span aria-hidden>·</span> {formatBytes(latest.apk.size)}</> : null}
            </p>
          </div>

          <figure className={styles.stage}>
            <svg className={styles.grooves} viewBox="0 0 540 540" fill="none" aria-hidden="true">
              {Array.from({ length: 23 }, (_, i) => <circle key={i} cx="270" cy="270" r={56 + i * 9} />)}
            </svg>
            <div className={styles.stageLabel}><span /> From the app</div>
            <div className={styles.phoneBack}>
              <Image src={search} alt="Harmonia search screen with music categories by mood and language" sizes="(max-width: 600px) 42vw, 226px" priority />
            </div>
            <div className={styles.phoneFront}>
              <Image src={lyrics} alt="Harmonia’s synced lyrics view, showing the current line highlighted" sizes="(max-width: 600px) 45vw, 240px" priority />
            </div>
            <figcaption>Search <span aria-hidden> / </span> Synced lyrics</figcaption>
          </figure>
        </section>

        <section id="features" className={styles.features} aria-labelledby="features-title">
          <div className={styles.sectionInner}>
            <div className={styles.featureHeader}>
              <p className={styles.kicker}>Inside Harmonia</p>
              <h2 id="features-title">On the go.<br />On your device.</h2>
            </div>
            <div className={styles.featureLayout}>
              <figure className={styles.libraryArt}>
                <Image src={library} alt="Downloads, Local Music, and Liked Music in the Harmonia library" sizes="(max-width: 600px) 80vw, 404px" />
                <figcaption>Library <span aria-hidden> / </span> On this device</figcaption>
              </figure>
              <ol className={styles.trackList}>
                <li id="audio-engine"><span aria-hidden>01</span><div><h3>Search across sources</h3><p>Find tracks on JioSaavn and YouTube Music, or play the audio files already on your phone.</p></div></li>
                <li><span aria-hidden>02</span><div><h3>Follow the lyrics</h3><p>When synced lyrics are available, they scroll with the track. Tap a line to jump to that part of the song.</p></div></li>
                <li><span aria-hidden>03</span><div><h3>Listen without a signal</h3><p>Save supported tracks for offline listening. Pause or skip from your Android lock screen without reopening the app.</p></div></li>
              </ol>
            </div>
          </div>
        </section>

        <section id="releases" className={styles.sectionInner} aria-labelledby="releases-title">
          <div className={styles.sectionHeading} id="changelog">
            <h2 id="releases-title">Releases</h2>
            <a className={styles.textLink} href={RELEASES_URL}>All releases on GitHub <ArrowUpRight size={16} aria-hidden /></a>
          </div>
          {releases.length ? (
            <ul className={styles.releases}>
              {releases.slice(0, 3).map((release, index) => <ReleaseRow key={release.tag} release={release} latest={index === 0} />)}
            </ul>
          ) : <p className={styles.muted}>See the latest builds and release notes on GitHub.</p>}
        </section>

        <section id="install" className={`${styles.sectionInner} ${styles.installSection}`} aria-labelledby="install-title">
          <div className={styles.install}>
            <div>
              <h2 id="install-title">Install on Android</h2>
              <p>Android {MIN_ANDROID} or later. This app is installed from an APK, not from the Play Store.</p>
              {downloadButton}
            </div>
            <ol>
              <li>Download the APK from GitHub and open it on your phone.</li>
              <li>If prompted, allow <strong>Install unknown apps</strong> for the browser or file manager that opened it.</li>
              <li>Tap <strong>Install</strong>. You can turn that permission off again afterward.</li>
            </ol>
          </div>
        </section>
      </main>
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <Brand />
          <p>Made by <a href="https://github.com/shreeharsh-patil">Shreeharsh Patil</a></p>
          <div><a href={ISSUES_URL}>Report an issue <ArrowUpRight size={14} aria-hidden /></a><a href={REPO_URL}>GitHub <ArrowUpRight size={14} aria-hidden /></a></div>
        </div>
        <p className={styles.footerNote}>Harmonia does not host music. Streaming and download availability depend on the source.</p>
      </footer>
    </div>
  )
}
