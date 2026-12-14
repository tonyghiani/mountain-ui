import type { MetadataRoute } from 'next';

/** Emits crawler rules during the static export. */
export const dynamic = 'force-static';

/** Allows indexing and points crawlers at the static sitemap. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: 'https://mountain-ui.com/sitemap.xml'
  };
}
