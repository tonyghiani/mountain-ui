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

## Dark mode

The `primary`, `accent`, `success`, `warning`, `danger` and `disabled` colours switch to a lighter shade through Tailwind's `dark:` variant. With the Mountain UI stylesheet that follows the [theme class or attribute](../react-components#light-and-dark-themes); with Tailwind alone it follows the system preference. `light` and `dark` are fixed colours and `current` inherits.
