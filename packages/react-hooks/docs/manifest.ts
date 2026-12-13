import type { IPackageDocsManifest } from '@mountain-ui/docs-manifest';

import { DarkModeExample } from './examples/dark_mode_example';

/** Public hook documentation aggregated into the central docs registry. */
export const HOOK_DOCS_MANIFEST: IPackageDocsManifest = {
  package: 'hooks',
  entries: [
    {
      slug: 'boolean',
      title: 'useBoolean',
      apiName: 'useBoolean',
      kind: 'hook',
      summary: 'Mutable boolean state with on, off, and toggle actions.',
      useCases: ['toggle-controls'],
      related: []
    },
    {
      slug: 'clipboard',
      title: 'useClipboard',
      apiName: 'useClipboard',
      kind: 'hook',
      summary: 'Copy text to the clipboard with success and failure reporting.',
      useCases: ['copy-to-clipboard'],
      related: []
    },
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
          sourcePath: 'packages/react-hooks/docs/examples/dark_mode_example.tsx',
          component: DarkModeExample
        }
      ]
    },
    {
      slug: 'event-listener',
      title: 'useEventListener',
      apiName: 'useEventListener',
      kind: 'hook',
      summary: 'Attach and clean up DOM event listeners with automatic removal on unmount.',
      useCases: ['window-events'],
      related: []
    },
    {
      slug: 'event-source',
      title: 'useEventSource',
      apiName: 'useEventSource',
      kind: 'hook',
      summary: 'Consume server-sent events with reconnection and error handling.',
      useCases: ['server-sent-events'],
      related: []
    },
    {
      slug: 'font-size',
      title: 'useFontSize',
      apiName: 'useFontSize',
      kind: 'hook',
      summary: 'Persist and read a user-selected font size preference.',
      useCases: ['accessibility'],
      related: []
    },
    {
      slug: 'is-client',
      title: 'useIsClient',
      apiName: 'useIsClient',
      kind: 'hook',
      summary: 'Detect whether the code is running in the browser after hydration.',
      useCases: ['client-only-rendering'],
      related: []
    },
    {
      slug: 'key-down',
      title: 'useKeyDown',
      apiName: 'useKeyDown',
      kind: 'hook',
      summary: 'Run a callback when a specific keyboard key is pressed.',
      useCases: ['keyboard-shortcuts'],
      related: []
    },
    {
      slug: 'local-storage',
      title: 'useLocalStorage',
      apiName: 'useLocalStorage',
      kind: 'hook',
      summary: 'Persist state to localStorage with cross-tab synchronization.',
      useCases: ['persisted-preferences'],
      related: []
    },
    {
      slug: 'media-query',
      title: 'useMediaQuery',
      apiName: 'useMediaQuery',
      kind: 'hook',
      summary: 'Match CSS media queries and react to changes in viewport conditions.',
      useCases: ['responsive-layouts'],
      related: []
    },
    {
      slug: 'outside-click',
      title: 'useOutsideClick',
      apiName: 'useOutsideClick',
      kind: 'hook',
      summary: 'Detect clicks outside a reference element for dismissible UI.',
      useCases: ['dismissible-menus'],
      related: []
    },
    {
      slug: 'prefers-dark-mode',
      title: 'usePrefersDarkMode',
      apiName: 'usePrefersDarkMode',
      kind: 'hook',
      summary: 'Read the system color-scheme preference without persisting a choice.',
      useCases: ['system-theme-detection'],
      related: []
    },
    {
      slug: 'toggle',
      title: 'useToggle',
      apiName: 'useToggle',
      kind: 'hook',
      summary: 'Toggle between two values with optional initial state.',
      useCases: ['binary-state'],
      related: []
    }
  ]
};
