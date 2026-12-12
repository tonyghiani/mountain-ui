import type { IPackageDocsManifest } from '../../../apps/docs/content/manifest';

/** Public utility documentation aggregated into the central docs registry. */
export const UTILITY_DOCS_MANIFEST: IPackageDocsManifest = {
  package: 'utils',
  entries: [
    {
      slug: 'format-duration',
      title: 'formatDuration',
      apiName: 'formatDuration',
      kind: 'utility',
      summary: 'Format milliseconds using the two largest whole duration units.',
      useCases: ['duration-formatting'],
      related: []
    }
  ]
};
