import apiData from '../generated/api.json';
import type { TPackageSlug } from '../content/manifest';

/** One generated property or nested option. */
export interface IApiProperty {
  name: string;
  type: string;
  required: boolean;
  description: string;
  defaultValue: string | null;
  isInherited?: boolean;
}

/** One generated call parameter. */
export interface IApiParameter {
  name: string;
  type: string;
  description: string;
  properties: IApiProperty[];
}

/** One generated function, component, or compound-member signature. */
export interface IApiSignature {
  name: string;
  description: string;
  parameters: IApiParameter[];
  returnType: string;
}

/** One generated compound component member. */
export interface IApiMember {
  name: string;
  description: string;
  signatures: IApiSignature[];
  props: IApiProperty[];
  source: IApiSource | null;
}

/** Source location without a commit-specific URL. */
export interface IApiSource {
  file: string;
  line: number;
}

/** Normalized public API data consumed by all reference routes. */
export interface IApiReference {
  name: string;
  description: string;
  signatures: IApiSignature[];
  members: IApiMember[];
  props: IApiProperty[];
  source: IApiSource | null;
}

/** Generated references keyed by package and public export name. */
export interface IApiCatalog {
  packages: Record<TPackageSlug, Record<string, IApiReference>>;
}

/** Build-generated API metadata. */
export const API_CATALOG: IApiCatalog = apiData;

interface IGetApiReferenceParams {
  packageSlug: TPackageSlug;
  apiName: string;
}

/** Resolves one public export from the generated catalog. */
export function getApiReference({
  packageSlug,
  apiName
}: IGetApiReferenceParams): IApiReference | undefined {
  return API_CATALOG.packages[packageSlug][apiName];
}
