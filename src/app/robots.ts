import { robotsConfig } from '@/lib/seoRoutes';

export default function robots() {
  return robotsConfig(process.env.NEXT_PUBLIC_SITE_URL);
}
