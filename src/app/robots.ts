import type { MetadataRoute } from 'next';

const ALLOWED_BOTS = [
  'Googlebot',
  'Google-Extended',
  'Bingbot',
  'OAI-SearchBot',
  'GPTBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'PerplexityBot',
  'Perplexity-User',
  'Applebot',
] as const;

const DISALLOW_PATHS = ['/api/', '/_next/'];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: DISALLOW_PATHS,
      },
      ...ALLOWED_BOTS.map((userAgent) => ({
        userAgent,
        allow: '/',
        disallow: DISALLOW_PATHS,
      })),
    ],
    sitemap: [
      'https://nexoranesia.com/sitemap.xml',
      'https://nexoranesia.com/lp/sitemap-index.xml',
    ],
  };
}
