import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      {
        source: '/artikel',
        destination: '/insights',
        permanent: true,
      },
      {
        source: '/artikel/:slug*',
        destination: '/insights/:slug*',
        permanent: true,
      },
    ];
  },
  async rewrites() {
    const lpOrigin = (
      process.env.NEXORA_LP_ORIGIN || 'https://nexora-lp-tau.vercel.app'
    ).replace(/\/+$/, '');
    return [
      {
        source: '/lp',
        destination: `${lpOrigin}/`,
      },
      {
        source: '/lp/:path*',
        destination: `${lpOrigin}/:path*`,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
