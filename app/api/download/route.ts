import { NextResponse } from 'next/server'

// Interim release hold pending distribution-rights review.
export const dynamic = 'force-dynamic'

export async function GET() {
  return NextResponse.json({ error: 'New downloads are paused pending release review.' }, {
    status: 503,
    headers: { 'Cache-Control': 'no-store' },
  })
}
