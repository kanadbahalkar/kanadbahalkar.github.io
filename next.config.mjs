/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',  // Enable static export
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // If deploying to https://<username>.github.io/<repo-name>/
  // basePath: '/<repo-name>',
  // assetPrefix: '/<repo-name>/',
}

export default nextConfig