---
'@mountain-ui/react-components': patch
---

Fix the published types and the accessibility of `MntBreadcrumbs`, `MntCodeBlock` and `MntLogView`.

The types of `MntGrid` imported a build alias that doesn't exist outside this repository, so they failed to resolve in a consumer's project.

`MntBreadcrumbs` is named "Breadcrumb" by default, skips `false` and `null` children, and hides the separator from screen readers. The separator is now a `<span class="mnt-breadcrumbs-separator">` instead of a `::before` on the `li`, and the `data-separator` attribute is gone.

`MntCodeBlock` comments and deleted lines reach 4.5:1. The scrollable code is a named region: `aria-label` and `aria-labelledby` now apply to it instead of the outer `div`.

`MntLogView` stays at the bottom when its container resizes while following. Its "Jump to end" button is solid, so the log text no longer shows through it. The focus rings of `MntLogView` and `MntCodeBlock` are no longer clipped.
