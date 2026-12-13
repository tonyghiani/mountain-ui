import type { IPackageDocsManifest } from '../../../apps/docs/content/manifest';

import { AppShellExample } from './examples/app_shell_example';
import { ModalExample } from './examples/modal_example';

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
      related: ['components/modal'],
      examples: [
        {
          slug: 'application-shell',
          title: 'Application shell',
          description: 'Compose navigation, header, footer, and scrolling content in one layout.',
          sourcePath: 'packages/react-components/docs/examples/app_shell_example.tsx',
          component: AppShellExample
        }
      ]
    },
    {
      slug: 'modal',
      title: 'Modal',
      apiName: 'MntModal',
      kind: 'component',
      summary: 'Controlled native dialog with accessible naming and keyboard-friendly dismissal.',
      useCases: ['focused-interaction'],
      related: ['components/app-shell'],
      examples: [
        {
          slug: 'controlled-modal',
          title: 'Controlled modal',
          description: 'Drive the dialog with useBoolean and the public Modal component.',
          sourcePath: 'packages/react-components/docs/examples/modal_example.tsx',
          component: ModalExample
        }
      ]
    }
  ]
};
