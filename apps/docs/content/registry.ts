import { ICON_DOCS_MANIFEST } from '../../../packages/icons/docs/manifest';
import { COMPONENT_DOCS_MANIFEST } from '../../../packages/react-components/docs/manifest';
import { HOOK_DOCS_MANIFEST } from '../../../packages/react-hooks/docs/manifest';
import { UTILITY_DOCS_MANIFEST } from '../../../packages/utils/docs/manifest';
import { getApiReference } from '../lib/api_reference';
import type { IPackageDocsManifest, IResolvedDocumentationEntry, TPackageSlug } from './manifest';

/** Explicit package-owned inputs included in the documentation site. */
export const PACKAGE_MANIFESTS: IPackageDocsManifest[] = [
  COMPONENT_DOCS_MANIFEST,
  HOOK_DOCS_MANIFEST,
  UTILITY_DOCS_MANIFEST,
  ICON_DOCS_MANIFEST
];

function resolveEntries(manifests: IPackageDocsManifest[]): IResolvedDocumentationEntry[] {
  return manifests.flatMap(manifest =>
    manifest.entries.map(entry => ({
      ...entry,
      package: manifest.package,
      route: `${manifest.package}/${entry.slug}`
    }))
  );
}

/** Rejects duplicate routes, missing generated references, and dangling related links. */
export function assertValidManifests(manifests: IPackageDocsManifest[]): void {
  const entries = resolveEntries(manifests);
  const routes = new Set<string>();

  entries.forEach(entry => {
    if (routes.has(entry.route)) {
      throw new Error(`Duplicate documentation route: ${entry.route}`);
    }
    routes.add(entry.route);

    const apiReference = getApiReference({ packageSlug: entry.package, apiName: entry.apiName });
    if (!apiReference) {
      throw new Error(`Missing generated API metadata: ${entry.package}/${entry.apiName}`);
    }
  });

  entries.forEach(entry => {
    entry.related.forEach(relatedRoute => {
      if (!routes.has(relatedRoute)) {
        throw new Error(`Unknown related documentation route: ${relatedRoute}`);
      }
    });
  });
}

assertValidManifests(PACKAGE_MANIFESTS);

/** All valid package entries with resolved public routes. */
export const DOCUMENTATION_ENTRIES: IResolvedDocumentationEntry[] =
  resolveEntries(PACKAGE_MANIFESTS);

interface IGetDocumentationEntryParams {
  packageSlug: TPackageSlug;
  slug: string;
}

/** Resolves one package entry used by a dynamic reference route. */
export function getDocumentationEntry({
  packageSlug,
  slug
}: IGetDocumentationEntryParams): IResolvedDocumentationEntry | undefined {
  return DOCUMENTATION_ENTRIES.find(entry => entry.package === packageSlug && entry.slug === slug);
}

/** Lists documented exports for one package in manifest order. */
export function getPackageEntries(packageSlug: TPackageSlug): IResolvedDocumentationEntry[] {
  return DOCUMENTATION_ENTRIES.filter(entry => entry.package === packageSlug);
}
