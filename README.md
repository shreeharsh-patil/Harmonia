<p align="center"><img src="public/harmonia-icon.png" alt="Harmonia icon" width="96" /></p>

# Harmonia

This repository is the public website and Android release mirror for **Harmonia Mobile**. The native app source and the backend live in separate repositories; they are not built by this project.

- [Visit the website](https://listenharmonia.vercel.app/)
- [Latest signed Android APK and release notes](https://github.com/shreeharsh-patil/Harmonia/releases/latest)
- [All releases](https://github.com/shreeharsh-patil/Harmonia/releases)
- [Report a website or distribution issue](https://github.com/shreeharsh-patil/Harmonia/issues)

## Install the Android app

Download `Harmonia-mobile.apk` from an official GitHub release and open it on Android. If Android prompts you to allow installation from your browser or file manager, enable that permission for the installation only; you can turn it off again afterward. The latest release includes a SHA-256 checksum asset. Use the release notes to verify what ships in a particular version.

Harmonia Mobile brings together local or downloaded music, synced lyrics where available, and Android playback controls. Streaming, offline availability, audio formats, and feature support depend on the source, build, and device.

## Run the website locally

Use Node.js and npm. From the repository root:

```sh
npm ci
npm run dev
```

Open [http://localhost:3100](http://localhost:3100). See [`.env.example`](.env.example) for optional configuration. Keep any GitHub token on the server, never in a public environment variable.

```sh
npm run typecheck
npm run build
npm start
```

## How this repo is organized

| Path | Purpose |
| --- | --- |
| [`app/`](app/) | Next.js landing page, download redirect, release information and invite route |
| [`public/`](public/) | Website assets, Android app-link metadata and the website-served update manifest |
| [`update-manifest.json`](update-manifest.json) | Root update metadata for release tooling |
| [`video-project/`](video-project/) | Separate source for the promotional demo video |

Release assets, download links and both manifest locations should describe the same published APK. This repository does not host a music catalog.
