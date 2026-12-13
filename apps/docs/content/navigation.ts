/** One destination in the primary documentation navigation. */
export interface INavigationItem {
  href: string;
  label: string;
}

/** Primary destinations shown in the documentation shell. */
export const NAVIGATION_ITEMS: INavigationItem[] = [
  { href: '/getting-started', label: 'Getting started' },
  { href: '/reference/components', label: 'Components' },
  { href: '/reference/hooks', label: 'Hooks' },
  { href: '/reference/utils', label: 'Utilities' },
  { href: '/reference/icons', label: 'Icons' },
  { href: '/examples', label: 'Examples' },
  { href: '/use-cases', label: 'Use cases' },
  { href: '/explore', label: 'Explore the range' }
];

/** Public package information shared by landing and reference routes. */
export interface IPackageSummary {
  name: string;
  slug: string;
  count: string;
  description: string;
}

/** Public package regions represented throughout the documentation. */
export const PACKAGE_SUMMARIES: IPackageSummary[] = [
  {
    name: 'Components',
    slug: 'components',
    count: '32 components',
    description: 'Accessible React primitives and composed interface patterns.'
  },
  {
    name: 'Hooks',
    slug: 'hooks',
    count: '13 hooks',
    description: 'Browser, state, event, storage, and preference behavior for React.'
  },
  {
    name: 'Utilities',
    slug: 'utils',
    count: '14 functions',
    description: 'Small functions shared across applications and Mountain UI packages.'
  },
  {
    name: 'Icons',
    slug: 'icons',
    count: '1,205 icons',
    description: 'A generated React icon catalog with consistent sizing and theming.'
  }
];
