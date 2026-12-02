export const DEFAULT_SITE_URL = 'https://biblenotesjournal.app';

export function siteUrlFromEnv(value: string | undefined | null): URL {
  const configured = value?.trim();
  return new URL(configured ? configured : DEFAULT_SITE_URL);
}

export function siteOriginFromEnv(value: string | undefined | null): string {
  const origin = siteUrlFromEnv(value).origin;
  return origin.endsWith('/') ? origin.slice(0, -1) : origin;
}
