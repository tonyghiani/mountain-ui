---
'@mountain-ui/react-components': minor
'@mountain-ui/icons': minor
'@mountain-ui/doc-tools': minor
---

Support dark mode in every component.

- `class="dark"` or `class="light"` on any element now sets the theme inside it, as `data-theme` does. The attribute wins when the two disagree on one element.
- **Check this when upgrading:** if your markup already uses a `dark` or `light` class for something else, those elements now change theme.
- The `MntSelect` arrow is lighter in dark mode.
- `MntIcon` colours and the doc-tools `Button`, `Card` and `Code` have dark values.
