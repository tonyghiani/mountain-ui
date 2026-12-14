import type { ComponentType } from 'react';

/** Packages included in the public documentation. */
export type TPackageSlug = 'components' | 'hooks' | 'icons' | 'utils';
/** Documentation page categories shared by manifests and routes. */
export type TDocumentationKind = 'component' | 'hook' | 'utility' | 'icon';

const PACKAGE_SLUGS: TPackageSlug[] = ['components', 'hooks', 'icons', 'utils'];

/** Narrows untrusted route parameters to documented packages. */
export function isPackageSlug(value: string): value is TPackageSlug {
  return PACKAGE_SLUGS.some(packageSlug => packageSlug === value);
}

/** One executable example and the exact source file displayed beside it. */
export interface IExampleManifest {
  slug: string;
  title: string;
  description: string;
  sourcePath: string;
  component: ComponentType;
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
  examples?: IExampleManifest[];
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
