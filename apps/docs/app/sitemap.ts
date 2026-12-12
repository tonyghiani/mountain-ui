import type { MetadataRoute } from 'next';

import { NAVIGATION_ITEMS, PACKAGE_SUMMARIES } from '../content/navigation';

/** Emits the sitemap during the static export. */
export const dynamic = 'force-static';

/** Describes every currently static documentation route for search engines. */
export default function sitemap(): MetadataRoute.Sitemap {
  const packageRoutes = PACKAGE_SUMMARIES.map(item => `/reference/${item.slug}`);
  const routes = ['', ...NAVIGATION_ITEMS.map(item => item.href), ...packageRoutes];

  return routes.map(route => ({
    url: `https://mountain-ui.com${route}`,
    changeFrequency: 'weekly'
  }));
}
