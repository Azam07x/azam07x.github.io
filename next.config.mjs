/** @type {import('next').NextConfig} */
const nextConfig = {
  // GitHub Pages serves this site from the root of Azam07x.github.io.
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
}

export default nextConfig
