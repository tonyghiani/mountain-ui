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
- `MntConfirmDialog` announces `loadingLabel` (default `Loading`) to screen readers while confirming.
- The close button is disabled without `onClose`, and while `MntConfirmDialog` is confirming.
- `MntModal` reopens if anything but `isOpen` closes it, including a `<form method="dialog">`
  submit and a `close()` call through the ref.
