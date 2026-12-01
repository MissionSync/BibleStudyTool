import { sitemapEntries } from '@/lib/seoRoutes';

export default function sitemap() {
  return sitemapEntries(process.env.NEXT_PUBLIC_SITE_URL);
}
