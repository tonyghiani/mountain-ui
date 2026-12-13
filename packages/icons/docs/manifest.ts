import type { IPackageDocsManifest } from '@mountain-ui/docs-manifest';

/** Public icon documentation aggregated into the central docs registry. */
export const ICON_DOCS_MANIFEST: IPackageDocsManifest = {
  package: 'icons',
  entries: [
    {
      slug: 'icon',
      title: 'MntIcon',
      apiName: 'MntIcon',
      kind: 'icon',
      summary: 'Shared SVG icon primitive for sizing, color, transitions, and accessible labeling.',
      useCases: ['icon-integration'],
      related: [],
      examples: []
    }
  ]
};
