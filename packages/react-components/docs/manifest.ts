import type { IPackageDocsManifest } from '../../../apps/docs/content/manifest';

/** Public component documentation aggregated into the central docs registry. */
export const COMPONENT_DOCS_MANIFEST: IPackageDocsManifest = {
  package: 'components',
  entries: [
    {
      slug: 'app-shell',
      title: 'AppShell',
      apiName: 'MntAppShell',
      kind: 'component',
      summary: 'Application layout with header, navigation, main content, footer, and a skip link.',
      useCases: ['application-navigation'],
      related: []
    }
  ]
};
