import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

/** Allows indexing and points crawlers at the static sitemap. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: 'https://mountain-ui.com/sitemap.xml'
  };
}
