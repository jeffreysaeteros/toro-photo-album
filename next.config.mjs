/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'firebasestorage.googleapis.com' },
      // or your CDN domain if fronted via custom domain
    ],
  },
  experimental: { serverActions: {} }
};
export default nextConfig;