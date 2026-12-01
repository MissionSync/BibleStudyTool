import type { MetadataRoute } from 'next';
import { siteOriginFromEnv } from './siteUrl';

export const ROBOTS_DISALLOW = [
  '/dashboard',
  '/notes',
  '/prayer',
  '/study',
  '/onboarding',
  '/api/',
  '/share',
];

export const SITEMAP_PATHS = ['/', '/privacy', '/terms', '/auth/signup', '/auth/login'] as const;

export function robotsConfig(siteUrl: string | undefined | null): MetadataRoute.Robots {
  const origin = siteOriginFromEnv(siteUrl);
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [...ROBOTS_DISALLOW],
      },
    ],
    sitemap: `${origin}/sitemap.xml`,
  };
}

export function sitemapEntries(siteUrl: string | undefined | null): MetadataRoute.Sitemap {
  const origin = siteOriginFromEnv(siteUrl);
  return SITEMAP_PATHS.map((path) => ({
    url: path === '/' ? `${origin}/` : `${origin}${path}`,
    changeFrequency: 'monthly' as const,
    priority: path === '/' ? 1 : path.startsWith('/auth') ? 0.5 : 0.7,
  }));
}

export const SHARE_SIGNUP_HREF = '/auth/signup?ref=share';
