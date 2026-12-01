import { describe, expect, it } from 'vitest';
import { DEFAULT_SITE_URL, siteOriginFromEnv, siteUrlFromEnv } from '../siteUrl';
import { ROBOTS_DISALLOW, SHARE_SIGNUP_HREF, robotsConfig, sitemapEntries } from '../seoRoutes';

describe('siteUrlFromEnv', () => {
  it('falls back to the live site origin', () => {
    expect(siteOriginFromEnv(undefined)).toBe(DEFAULT_SITE_URL);
    expect(siteOriginFromEnv('')).toBe(DEFAULT_SITE_URL);
    expect(siteOriginFromEnv('   ')).toBe(DEFAULT_SITE_URL);
  });

  it('uses a configured origin without a trailing slash', () => {
    expect(siteOriginFromEnv('https://example.test/')).toBe('https://example.test');
    expect(siteUrlFromEnv('https://example.test').origin).toBe('https://example.test');
  });
});

describe('robots and sitemap', () => {
  it('points robots at the sitemap and disallows signed-in routes', () => {
    const robots = robotsConfig('https://biblenotesjournal.app');
    expect(robots.sitemap).toBe('https://biblenotesjournal.app/sitemap.xml');
    expect(robots.rules).toEqual([
      {
        userAgent: '*',
        allow: '/',
        disallow: ROBOTS_DISALLOW,
      },
    ]);
    expect(ROBOTS_DISALLOW).toEqual(expect.arrayContaining(['/dashboard', '/notes', '/prayer', '/share', '/api/']));
  });

  it('lists public marketing and legal URLs', () => {
    const urls = sitemapEntries('https://biblenotesjournal.app').map((entry) => entry.url);
    expect(urls).toEqual([
      'https://biblenotesjournal.app/',
      'https://biblenotesjournal.app/privacy',
      'https://biblenotesjournal.app/terms',
      'https://biblenotesjournal.app/auth/signup',
      'https://biblenotesjournal.app/auth/login',
    ]);
  });

  it('sends shared-note visitors to signup with a share referral', () => {
    expect(SHARE_SIGNUP_HREF).toBe('/auth/signup?ref=share');
  });
});
