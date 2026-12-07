---
'@mountain-ui/react-components': major
'@mountain-ui/icons': major
'@mountain-ui/doc-tools': patch
---

Move to Tailwind CSS 4 with a CSS entry point.

`@mountain-ui/react-components` now ships its theme tokens and component classes in `styles.css`, and `withMntConfig` is gone. `@mountain-ui/icons` now needs Tailwind CSS 4 as well. `@mountain-ui/doc-tools` moves to `react-mnt` 1.2.

To migrate:

1. Upgrade to Tailwind CSS 4.
2. Remove `withMntConfig` from your `tailwind.config.*`, and delete the file if it only wrapped `withMntConfig`.
3. Import the styles right after Tailwind in your main CSS file:

   ```css
   @import 'tailwindcss';
   @import '@mountain-ui/react-components/styles.css';
   ```
