// next.config.mjs
const nextConfig = {
  // ...images config
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },

  experimental: {
    esmExternals: 'loose',
  },

  webpack(config, { dev, isServer }) {
    if (!dev && !isServer) {
      Object.assign(config.resolve, {
        alias: {
          ...config.resolve.alias,
        },
      });
    }
    return config;
  },
};