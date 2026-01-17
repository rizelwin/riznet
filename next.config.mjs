/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'naokscpvlzwuoonlkaeu.supabase.co',
        pathname: '/storage/v1/object/public/v1/**',
      },
    ],
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 604800,
  },
};

let config = nextConfig;

if (process.env.ANALYZE === 'true') {
  const { default: withBundleAnalyzer } = await import('@next/bundle-analyzer');
  config = withBundleAnalyzer({ enabled: true })(nextConfig);
}

export default config;