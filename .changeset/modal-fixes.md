---
'@mountain-ui/react-components': patch
---

Fix `MntModal` and `MntConfirmDialog`:

- `MntModal` opens when mounted with `isOpen` true.
- Escape reaches only the modal it is pressed in; closed modals no longer call `onClose`.
- `MntModal` requires `aria-label` or `aria-labelledby`; the `mnt-modal` default label is gone.
- A `ref` passed to `MntModal` no longer replaces its internal one.
- New `closeLabel` prop for the close button.
- The confirm button of `MntConfirmDialog` uses `isLoading`.
