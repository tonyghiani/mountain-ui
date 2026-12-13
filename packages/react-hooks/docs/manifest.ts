import type { IPackageDocsManifest } from '../../../apps/docs/content/manifest';

import { DarkModeExample } from '../../react-components/docs/examples/dark_mode_example';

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
      related: ['components/app-shell'],
      examples: [
        {
          slug: 'theme-toggle',
          title: 'Theme toggle',
          description: 'Persist a theme choice while keeping server-rendered markup consistent.',
          sourcePath: 'packages/react-components/docs/examples/dark_mode_example.tsx',
          component: DarkModeExample
        }
      ]
    }
  ]
};
