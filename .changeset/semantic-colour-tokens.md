---
'@mountain-ui/react-components': minor
---

Add semantic colour tokens (`surface`, `surface-raised`, `surface-sunken`, `text`, `text-muted`, `border`, `accent`, `ok`, `warn`, `danger`, `active`) with a light and a dark theme, and move every component onto them.

- The theme follows `prefers-color-scheme`. To keep your app light, set `data-theme="light"` on `<html>`.
- `data-theme="dark"` or `data-theme="light"` on any element sets the theme inside it, and Tailwind's `dark:` variant now follows the same rules.
- Some light colours changed: role colours are darker for contrast, inline code is now light, and `MntCodeBlock` stays dark.
- `--c-text-primary`, `--c-text-secondary`, `--c-text-caption` and `--c-heading*` still work and now point at the new tokens.
