/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  turbopack: {
    // Silence workspace root warning by explicitly setting the root
    root: process.cwd(),
  },
}

export default nextConfig
