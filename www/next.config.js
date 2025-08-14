// const nextConfig = {
//   reactStrictMode: true,
//   experimental: { appDir: true },
// };

// module.exports = nextConfig;


/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  reactStrictMode: true,
  trailingSlash: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        // pathname: '/account123/**',
      },
    ],
  },  
  eslint: {
    ignoreDuringBuilds: true,
  },
}

module.exports = nextConfig