---
'@mountain-ui/react-components': patch
---

Fix `MntInput` accessibility. The field has a boundary and shows focus in forced-colours mode, the focus indicator gains a 1px outer ring, adornment `children` are no longer inside the `<label>`, the label is linked to the input even without an `id`, and `status='error'` sets `aria-invalid`. The `caption` describes the input and sits in a polite live region, so the `<p>` is now always rendered. Sizes `m` and `l` apply the body text size, and a disabled input looks disabled.

The placeholder, focus, success and warning colours are darker to reach 4.5:1 contrast. `MntTextarea` and `MntSelect` share the success and warning colours.
