import type { IDocumentationEntry, IPackageDocsManifest } from './manifest';
import { assertValidManifests } from './registry';

const APP_SHELL_ENTRY: IDocumentationEntry = {
  slug: 'app-shell',
  title: 'AppShell',
  apiName: 'MntAppShell',
  kind: 'component',
  summary: 'Application layout.',
  useCases: [],
  related: []
};

describe('assertValidManifests', () => {
  it('rejects duplicate documentation routes', () => {
    const manifests: IPackageDocsManifest[] = [
      { package: 'components', entries: [APP_SHELL_ENTRY] },
      { package: 'components', entries: [APP_SHELL_ENTRY] }
    ];

    expect(() => assertValidManifests(manifests)).toThrow(
      'Duplicate documentation route: components/app-shell'
    );
  });

  it('rejects related links that have no documentation route', () => {
    const manifests: IPackageDocsManifest[] = [
      {
        package: 'components',
        entries: [{ ...APP_SHELL_ENTRY, related: ['components/missing'] }]
      }
    ];

    expect(() => assertValidManifests(manifests)).toThrow(
      'Unknown related documentation route: components/missing'
    );
  });
});
