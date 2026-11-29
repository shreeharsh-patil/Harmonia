import { NextResponse } from 'next/server'

const GITHUB_DOWNLOAD_URL =
  'https://github.com/shreeharsh-patil/Harmonia/releases/latest/download/Harmonia-mobile.apk'

// Keep direct API callers compatible while letting GitHub serve the APK bytes.
export const revalidate = 86_400

export async function GET() {
  return NextResponse.redirect(GITHUB_DOWNLOAD_URL, {
    status: 302,
    headers: {
      'Cache-Control': 'public, max-age=300, s-maxage=86400, stale-while-revalidate=604800',
    },
  })
}
