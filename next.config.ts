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
      {
        source: '/insights/panduan-artificial-intelligence-:rest',
        destination: '/insights/belajar-ai-computer-vision-python-pelajar-mediapipe',
        permanent: true,
      },
      {
        source: '/insights/panduan-coding-:rest',
        destination: '/insights/panduan-belajar-coding-anak-scratch-sampai-python',
        permanent: true,
      },
      {
        source: '/insights/panduan-internet-of-:rest',
        destination: '/insights/perbandingan-mikrokontroler-robotika-arduino-esp32-raspberry-pi',
        permanent: true,
      },
      {
        source: '/insights/panduan-kompetisi-:rest',
        destination: '/insights/strategi-mempersiapkan-tim-sekolah-juara-olimpiade-robotika-wro-fll',
        permanent: true,
      },
      {
        source: '/insights/panduan-robotika-:rest',
        destination: '/insights/kursus-les-privat-robotik-anak-remaja-terbaik',
        permanent: true,
      },
      {
        source: '/insights/panduan-stem-:rest',
        destination: '/insights/panduan-membangun-lab-stem-robotika-modern-sekolah',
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
