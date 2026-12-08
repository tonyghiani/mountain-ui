---
'@mountain-ui/react-hooks': patch
---

Fix `useDarkMode` and the published hook types.

- `useDarkMode` follows the system preference until its setter is called, and stores only that explicit choice. A system change no longer overrides it. A value stored by an earlier version still counts as a choice, including one it wrote on its own after a system change or with the hook mounted twice; remove the storage key to follow the system again.
- `useDarkMode` returns the typed tuple `[boolean, (isDark: boolean) => void]` and removes its media query listener on unmount.
- `useLocalStorage` no longer writes `"undefined"` for a key that has no value and no initial value.
- The published type of `useKeyDown` no longer imports `ts-key-enum`.
