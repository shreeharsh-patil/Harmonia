import path from 'node:path'
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.resolve(process.cwd()),
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: 'raw.githubusercontent.com' },
      { protocol: 'https', hostname: 'avatars.githubusercontent.com' },
    ],
  },
  experimental: {
    optimizePackageImports: ['lucide-react', 'react-icons', 'framer-motion'],
  },
  headers: async () => [
    {
      source: '/:all*(svg|jpg|png|webp|avif|mp4)',
      headers: [
        {
          key: 'Cache-Control',
          value: 'public, max-age=31536000, immutable',
        },
      ],
    },
  ],
  redirects: async () => [
    {
      source: '/Harmonia-mobile.apk',
      destination: 'https://github.com/shreeharsh-patil/Harmonia/releases/latest/download/Harmonia-mobile.apk',
      permanent: true,
    },
    {
      source: '/releases/:file*.apk',
      destination: 'https://github.com/shreeharsh-patil/Harmonia/releases/latest/download/Harmonia-mobile.apk',
      permanent: true,
    },
  ],
}

export default nextConfig
