---
'@mountain-ui/react-components': patch
---

Make buttons, tags, tables and accordions usable with a keyboard and a screen reader.

- `styles.css` no longer sets `outline: none` on every `input`, `button`, `select` and `textarea`. Your own native controls show the browser's focus ring again.
- `MntButton` and `MntIconButton` show an outline on keyboard focus, and keep their accessible name while loading.
- `MntAccordion.Summary` is a `<button>` with `aria-expanded` and `aria-controls`, so don't put headings or other interactive elements inside it; wrap it in a heading instead. Its props are now button props. An `onClick` on the accordion or the summary runs along with the toggle instead of replacing it; to keep the accordion from toggling, control it with `expanded`.
- A collapsed `MntAccordion.Detail` is `inert`. An expanded one has `height: auto`, so content that grows or reflows is no longer clipped; the open and close animation now needs `interpolate-size` support in the browser. A `style` on the detail merges with the height instead of replacing it. An expanded detail has 4px of padding, so focus rings inside it are not clipped; a padding class of yours replaces it.
- A disabled `solid` button has dark text, and an `aria-busy` you pass to a button is no longer dropped.
- `MntTag` renders a button when it has `onClick`, accepts a `statusLabel` for screen readers, and has darker colours so its text reaches 4.5:1.
- `MntTable` no longer calls `onRowClick` for clicks on a button, link or form control inside a row.
- `MntHeading` renders an `<h1>` when it has no `variant`.
