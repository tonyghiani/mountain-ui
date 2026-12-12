import type { IPackageDocsManifest } from '../../../apps/docs/content/manifest';

/** Public hook documentation aggregated into the central docs registry. */
export const HOOK_DOCS_MANIFEST: IPackageDocsManifest = {
  package: 'hooks',
  entries: [
    {
      slug: 'dark-mode',
      title: 'useDarkMode',
      apiName: 'useDarkMode',
      kind: 'hook',
      summary: 'Follow the system color scheme and persist an explicit light or dark preference.',
      useCases: ['theme-switching'],
      related: []
    }
  ]
};
