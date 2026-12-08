# `icons`

> TODO: description

## Usage

```
const icons = require('icons');

// TODO: DEMONSTRATE API
```

## Styles setup

The icons are styled with Tailwind CSS 4 classes, and the `light` and `dark` colours come from `@mountain-ui/react-components/styles.css`. Tailwind skips `node_modules` when it looks for classes, so point it at the icons with an `@source` next to the other imports, adjusting the path to where your CSS file sits:

```css
@import 'tailwindcss';
@import '@mountain-ui/react-components/styles.css';

@source '../node_modules/@mountain-ui/icons/dist';
```
