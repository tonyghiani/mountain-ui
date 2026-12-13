import type { IPackageDocsManifest } from '@mountain-ui/docs-manifest';

/** Public utility documentation aggregated into the central docs registry. */
export const UTILITY_DOCS_MANIFEST: IPackageDocsManifest = {
  package: 'utils',
  entries: [
    {
      slug: 'debounce',
      title: 'debounce',
      apiName: 'debounce',
      kind: 'utility',
      summary: 'Delay function execution until after a pause in calls.',
      useCases: ['search-input'],
      related: []
    },
    {
      slug: 'format-duration',
      title: 'formatDuration',
      apiName: 'formatDuration',
      kind: 'utility',
      summary: 'Format milliseconds using the two largest whole duration units.',
      useCases: ['duration-formatting'],
      related: []
    },
    {
      slug: 'format-relative-time',
      title: 'formatRelativeTime',
      apiName: 'formatRelativeTime',
      kind: 'utility',
      summary: 'Format a timestamp as a human-readable relative time string.',
      useCases: ['timestamps'],
      related: []
    },
    {
      slug: 'has-window',
      title: 'hasWindow',
      apiName: 'hasWindow',
      kind: 'utility',
      summary: 'Detect whether the global window object is available.',
      useCases: ['ssr-detection'],
      related: []
    },
    {
      slug: 'is-bare-object',
      title: 'isBareObject',
      apiName: 'isBareObject',
      kind: 'utility',
      summary: 'Check whether a value is a plain object created by Object or object literal.',
      useCases: ['type-guards'],
      related: []
    },
    {
      slug: 'is-function',
      title: 'isFunction',
      apiName: 'isFunction',
      kind: 'utility',
      summary: 'Check whether a value is a function.',
      useCases: ['type-guards'],
      related: []
    },
    {
      slug: 'is-string',
      title: 'isString',
      apiName: 'isString',
      kind: 'utility',
      summary: 'Check whether a value is a string.',
      useCases: ['type-guards'],
      related: []
    },
    {
      slug: 'pipe',
      title: 'pipe',
      apiName: 'pipe',
      kind: 'utility',
      summary: 'Compose functions left-to-right, passing the output of each as input to the next.',
      useCases: ['function-composition'],
      related: []
    },
    {
      slug: 'sleep',
      title: 'sleep',
      apiName: 'sleep',
      kind: 'utility',
      summary: 'Pause execution for a specified number of milliseconds.',
      useCases: ['delayed-actions'],
      related: []
    },
    {
      slug: 'to-lower-case-first',
      title: 'toLowerCaseFirst',
      apiName: 'toLowerCaseFirst',
      kind: 'utility',
      summary: 'Lowercase the first character of a string.',
      useCases: ['text-formatting'],
      related: []
    },
    {
      slug: 'to-upper-case-first',
      title: 'toUpperCaseFirst',
      apiName: 'toUpperCaseFirst',
      kind: 'utility',
      summary: 'Uppercase the first character of a string.',
      useCases: ['text-formatting'],
      related: []
    },
    {
      slug: 'truncate-middle',
      title: 'truncateMiddle',
      apiName: 'truncateMiddle',
      kind: 'utility',
      summary: 'Truncate a string in the middle, preserving the start and end.',
      useCases: ['ellipsized-text'],
      related: []
    }
  ]
};
