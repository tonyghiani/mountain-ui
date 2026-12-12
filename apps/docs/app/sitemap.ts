import type { MetadataRoute } from 'next';

import { NAVIGATION_ITEMS, PACKAGE_SUMMARIES } from '../content/navigation';
import { DOCUMENTATION_ENTRIES } from '../content/registry';

/** Emits the sitemap during the static export. */
export const dynamic = 'force-static';

/** Describes every currently static documentation route for search engines. */
export default function sitemap(): MetadataRoute.Sitemap {
  const packageRoutes = PACKAGE_SUMMARIES.map(item => `/reference/${item.slug}`);
  const apiRoutes = DOCUMENTATION_ENTRIES.map(entry => `/reference/${entry.route}`);
  const routes = ['', ...NAVIGATION_ITEMS.map(item => item.href), ...packageRoutes, ...apiRoutes];

  return routes.map(route => ({
    url: `https://mountain-ui.com${route}`,
    changeFrequency: 'weekly'
  }));
}
