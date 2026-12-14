import type { IPackageDocsManifest } from '@mountain-ui/docs-manifest';

import { BooleanExample } from './examples/boolean_example';
import { ClipboardExample } from './examples/clipboard_example';
import { DarkModeExample } from './examples/dark_mode_example';
import { IsClientExample } from './examples/is_client_example';
import { KeyDownExample } from './examples/key_down_example';
import { LocalStorageExample } from './examples/local_storage_example';
import { MediaQueryExample } from './examples/media_query_example';
import { OutsideClickExample } from './examples/outside_click_example';
import { PrefersDarkModeExample } from './examples/prefers_dark_mode_example';
import { ToggleExample } from './examples/toggle_example';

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
      related: [],
      examples: [
        {
          slug: 'boolean',
          title: 'useBoolean',
          description: 'Mutable boolean state with on, off, and toggle actions.',
          sourcePath: 'packages/react-hooks/docs/examples/boolean_example.tsx',
          component: BooleanExample
        }
      ]
    },
    {
      slug: 'clipboard',
      title: 'useClipboard',
      apiName: 'useClipboard',
      kind: 'hook',
      summary: 'Copy text to the clipboard with success and failure reporting.',
      useCases: ['copy-to-clipboard'],
      related: [],
      examples: [
        {
          slug: 'clipboard',
          title: 'useClipboard',
          description: 'Copy text to the clipboard with success and failure reporting.',
          sourcePath: 'packages/react-hooks/docs/examples/clipboard_example.tsx',
          component: ClipboardExample
        }
      ]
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
      slug: 'is-client',
      title: 'useIsClient',
      apiName: 'useIsClient',
      kind: 'hook',
      summary: 'Detect whether the code is running in the browser after hydration.',
      useCases: ['client-only-rendering'],
      related: [],
      examples: [
        {
          slug: 'is-client',
          title: 'useIsClient',
          description: 'Detect whether the code is running in the browser after hydration.',
          sourcePath: 'packages/react-hooks/docs/examples/is_client_example.tsx',
          component: IsClientExample
        }
      ]
    },
    {
      slug: 'key-down',
      title: 'useKeyDown',
      apiName: 'useKeyDown',
      kind: 'hook',
      summary: 'Run a callback when a specific keyboard key is pressed.',
      useCases: ['keyboard-shortcuts'],
      related: [],
      examples: [
        {
          slug: 'key-down',
          title: 'useKeyDown',
          description: 'Run a callback when a specific keyboard key is pressed.',
          sourcePath: 'packages/react-hooks/docs/examples/key_down_example.tsx',
          component: KeyDownExample
        }
      ]
    },
    {
      slug: 'local-storage',
      title: 'useLocalStorage',
      apiName: 'useLocalStorage',
      kind: 'hook',
      summary: 'Persist state to localStorage with cross-tab synchronization.',
      useCases: ['persisted-preferences'],
      related: [],
      examples: [
        {
          slug: 'local-storage',
          title: 'useLocalStorage',
          description: 'Persist state to localStorage with cross-tab synchronization.',
          sourcePath: 'packages/react-hooks/docs/examples/local_storage_example.tsx',
          component: LocalStorageExample
        }
      ]
    },
    {
      slug: 'media-query',
      title: 'useMediaQuery',
      apiName: 'useMediaQuery',
      kind: 'hook',
      summary: 'Match CSS media queries and react to changes in viewport conditions.',
      useCases: ['responsive-layouts'],
      related: [],
      examples: [
        {
          slug: 'media-query',
          title: 'useMediaQuery',
          description: 'Match CSS media queries and react to changes in viewport conditions.',
          sourcePath: 'packages/react-hooks/docs/examples/media_query_example.tsx',
          component: MediaQueryExample
        }
      ]
    },
    {
      slug: 'outside-click',
      title: 'useOutsideClick',
      apiName: 'useOutsideClick',
      kind: 'hook',
      summary: 'Detect clicks outside a reference element for dismissible UI.',
      useCases: ['dismissible-menus'],
      related: [],
      examples: [
        {
          slug: 'outside-click',
          title: 'useOutsideClick',
          description: 'Detect clicks outside a reference element for dismissible UI.',
          sourcePath: 'packages/react-hooks/docs/examples/outside_click_example.tsx',
          component: OutsideClickExample
        }
      ]
    },
    {
      slug: 'prefers-dark-mode',
      title: 'usePrefersDarkMode',
      apiName: 'usePrefersDarkMode',
      kind: 'hook',
      summary: 'Read the system color-scheme preference without persisting a choice.',
      useCases: ['system-theme-detection'],
      related: [],
      examples: [
        {
          slug: 'prefers-dark-mode',
          title: 'usePrefersDarkMode',
          description: 'Read the system color-scheme preference without persisting a choice.',
          sourcePath: 'packages/react-hooks/docs/examples/prefers_dark_mode_example.tsx',
          component: PrefersDarkModeExample
        }
      ]
    },
    {
      slug: 'toggle',
      title: 'useToggle',
      apiName: 'useToggle',
      kind: 'hook',
      summary: 'Toggle between two values with optional initial state.',
      useCases: ['binary-state'],
      related: [],
      examples: [
        {
          slug: 'toggle',
          title: 'useToggle',
          description: 'Toggle between two values with optional initial state.',
          sourcePath: 'packages/react-hooks/docs/examples/toggle_example.tsx',
          component: ToggleExample
        }
      ]
    }
  ]
};
