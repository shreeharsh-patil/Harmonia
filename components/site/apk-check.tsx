'use client'

import { useRef, useState } from 'react'
import type { Release } from '@/lib/github'

export function ApkCheck({ release }: { release: Release }) {
  const [message, setMessage] = useState('')
  const request = useRef(0)

  async function check(file: File) {
    const id = ++request.current
    const packages = [release.apk, release.arm64Apk]
    const candidates = packages.filter(asset => asset?.size === file.size)
    if (!candidates.length || /\.(part|crdownload|download|tmp)$/i.test(file.name)) {
      setMessage('This file is incomplete or a different version. Resume the download or get a fresh copy above.')
      return
    }

    if (!candidates.some(asset => asset?.sha256)) {
      setMessage('The size matches, but this release has no checksum to verify the file.')
      return
    }

    setMessage('Checking your file…')
    try {
      // Load only on demand and keep memory bounded on low-end phones.
      const { sha256 } = await import('@noble/hashes/sha2')
      const hash = sha256.create()
      const chunk = 1024 * 1024
      for (let start = 0; start < file.size; start += chunk) {
        if (id !== request.current) return
        const bytes = await file.slice(start, start + chunk).arrayBuffer()
        hash.update(new Uint8Array(bytes))
      }
      if (id !== request.current) return
      const digest = Array.from(hash.digest(), b => b.toString(16).padStart(2, '0')).join('')
      const match = candidates.find(asset => asset?.sha256 === digest)
      if (!match) {
        setMessage('Checksum mismatch. Do not install this file. Download a fresh copy above.')
        return
      }
      const variant = match === release.arm64Apk ? 'ARM64' : 'Universal'
      setMessage(`Verified. Your file matches the official ${variant} APK for ${release.tag}.`)
    } catch {
      if (id === request.current) {
        setMessage('Could not read or verify this file. Check that the download finished and try again.')
      }
    }
  }

  return (
    <div id="check-apk" className="mx-auto mt-9 max-w-xl scroll-mt-12 rounded-2xl border border-black/15 bg-white/60 p-6 text-[#151715]">
      <h3 className="font-semibold">Check your download</h3>
      <p className="mt-2 text-sm leading-relaxed text-black/75">
        Seeing a package parsing error? Open Downloads in your browser and resume any
        interrupted transfer. Choose the finished APK below to check it on this device.
        Your file stays private.
      </p>
      <input
        className="mt-4 block w-full min-w-0 text-sm file:mr-3 file:cursor-pointer file:rounded-full file:bg-[#171917] file:px-4 file:py-2.5 file:text-white"
        type="file"
        aria-label="Choose an APK to verify"
        onChange={event => {
          const file = event.currentTarget.files?.[0]
          event.currentTarget.value = ''
          if (file) void check(file)
        }}
      />
      <p role="status" className="text-sm font-medium leading-relaxed not-empty:mt-3">{message}</p>
    </div>
  )
}
