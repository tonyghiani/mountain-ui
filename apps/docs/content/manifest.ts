export type TPackageSlug = 'components' | 'hooks' | 'icons' | 'utils';
export type TDocumentationKind = 'component' | 'hook' | 'utility' | 'icon';

const PACKAGE_SLUGS: TPackageSlug[] = ['components', 'hooks', 'icons', 'utils'];

/** Narrows untrusted route parameters to documented packages. */
export function isPackageSlug(value: string): value is TPackageSlug {
  return PACKAGE_SLUGS.some(packageSlug => packageSlug === value);
}

/** One public API documented by a package-owned route. */
export interface IDocumentationEntry {
  slug: string;
  title: string;
  apiName: string;
  kind: TDocumentationKind;
  summary: string;
  useCases: string[];
  related: string[];
}

/** Documentation owned by one publishable package and aggregated by the app. */
export interface IPackageDocsManifest {
  package: TPackageSlug;
  entries: IDocumentationEntry[];
}

/** One manifest entry with its resolved public route. */
export interface IResolvedDocumentationEntry extends IDocumentationEntry {
  package: TPackageSlug;
  route: string;
}
