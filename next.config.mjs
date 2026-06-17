/** @type {import('next').NextConfig} */
import path from 'path'
const nextConfig = {
  turbopack: {
    root: path.resolve('./'),
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
