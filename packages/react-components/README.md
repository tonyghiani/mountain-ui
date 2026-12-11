# @mountain-ui/react-components

<p>
  <a href="https://www.npmjs.com/package/@mountain-ui/react-components" target="_blank">
    <img alt="License: MIT" src="https://img.shields.io/npm/v/@mountain-ui/react-components?style=for-the-badge" />
  </a>
  <img src="https://img.shields.io/badge/node-%3E%3D12.6.0-blue.svg?style=for-the-badge" />
  <img src="https://img.shields.io/badge/yarn-%3E%3D1.22.0-blue.svg?style=for-the-badge" />
  <a href="https://github.com/tonyghiani/mountain-ui/blob/master/LICENSE" target="_blank">
    <img alt="License: MIT" src="https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge" />
  </a>
  <a href="https://twitter.com/tonyghiani" target="_blank">
    <img alt="Twitter: tonyghiani" src="https://img.shields.io/twitter/follow/tonyghiani?style=for-the-badge&logo=x" />
  </a>
</p>

Welcome to the @mountain-ui/react-components library documentation! This component library follows the atomic design structure, providing a scalable and organized approach to building UI components. Leveraging the power of [`react-mnt`](https://github.com/tonyghiani/mnt), our library offers features such as polymorphism, composability, and strong typing for seamless integration into your React applications.

## Prerequisites

Before integrating our component library into your project, ensure that you have the following prerequisites:

- **Node.js:** Make sure Node.js is installed on your machine. You can download it from [nodejs.org](https://nodejs.org/).

## Installation

To install and use the @mountain-ui/react-components library, follow these steps:

1. Open a terminal window in your project directory.

2. Run the following command to install the component library:

   ```bash
   npm install @mountain-ui/react-components
   ```

3. Once installed, you can import and use the components in your project.

## Styles setup

The components are styled with [Tailwind CSS](https://tailwindcss.com) 4. Set up Tailwind in your project, then import the Mountain UI stylesheet right after it in your main CSS file:

```css
@import 'tailwindcss';
@import '@mountain-ui/react-components/styles.css';
```

No JavaScript config is needed. The stylesheet adds the Mountain UI theme tokens (fonts, font sizes, colours, shadows), the component classes, and an `@source` for the built components, so Tailwind generates every class they use.

To change a token, redefine it in your own `@theme` after the import. Yours wins because it comes later:

```css
@import 'tailwindcss';
@import '@mountain-ui/react-components/styles.css';

@theme {
  --color-dark: hsl(220, 20%, 12%);
}
```

Headings take their colour from `--c-heading` when you set it on `:root`, and fall back to `--c-text`.

## Light and dark themes

The components colour themselves with semantic tokens, each with a light and a dark value:

| Token            | Variable             | Use                                                   |
| ---------------- | -------------------- | ----------------------------------------------------- |
| `surface`        | `--c-surface`        | Page background                                       |
| `surface-raised` | `--c-surface-raised` | Dialogs, toasts and other layers above the page       |
| `surface-sunken` | `--c-surface-sunken` | Code, logs and other inset areas                      |
| `text`           | `--c-text`           | Body text and headings                                |
| `text-muted`     | `--c-text-muted`     | Secondary text                                        |
| `border`         | `--c-border`         | Dividers                                              |
| `accent`         | `--c-accent`         | Primary actions, links, focus rings and info statuses |
| `ok`             | `--c-ok`             | Success                                               |
| `warn`           | `--c-warn`           | Warnings                                              |
| `danger`         | `--c-danger`         | Errors and destructive actions                        |
| `active`         | `--c-active`         | The `accent` button colour                            |

Each token is also a Tailwind colour, so `bg-surface`, `text-text-muted` and `border-border` work in your own markup.

Without any setup the theme follows the system's `prefers-color-scheme`. To choose it yourself, put the class `dark` or `light` on any element, and everything inside it follows. The theme changes the tokens but paints nothing, so give that element a background and text colour:

```html
<div class="dark bg-surface text-text">...</div>
```

`data-theme="dark"` and `data-theme="light"` do the same, and win when an element also has the opposite class. On `<html>` without a `dark` class, any other `data-theme` value counts as light and turns the system preference off.

With [next-themes](https://github.com/pacocoursey/next-themes), use `attribute="class"`. If your own code only adds and removes `dark`, add `light` when you remove it, or a dark system keeps the components dark.

The stylesheet also redefines Tailwind's `dark:` variant to follow the class, the attribute and the system preference. It handles one theme nested inside the other, but not a third level, where only the tokens stay correct. A `@custom-variant dark` of your own declared after the import replaces it.

To change a colour, set its `--c-*` variable rather than the Tailwind `--color-*` one, which not every component style reads. Set it for each theme: the first block alone would also apply in dark mode, and the media query covers a dark system with no theme chosen.

```css
:root,
[data-theme='light'],
.light {
  --c-accent: hsl(262, 70%, 45%);
}

[data-theme='dark'],
.dark:where(:not([data-theme='light'])) {
  --c-accent: hsl(262, 90%, 75%);
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme], .light) {
    --c-accent: hsl(262, 90%, 75%);
  }
}
```

### Theme switch

`useDarkMode` from [`@mountain-ui/react-hooks`](../react-hooks) follows the system preference until the user picks a theme, then remembers the choice. Write its value to the attribute on `<html>`, so the page background and scrollbars follow too:

```jsx
import { useEffect } from 'react';
import { MntButton } from '@mountain-ui/react-components';
import { useDarkMode } from '@mountain-ui/react-hooks';

function ThemeSwitch() {
  const [isDarkMode, setDarkMode] = useDarkMode();

  useEffect(() => {
    document.documentElement.dataset.theme = isDarkMode ? 'dark' : 'light';
  }, [isDarkMode]);

  return (
    <MntButton onClick={() => setDarkMode(!isDarkMode)}>
      Switch to {isDarkMode ? 'light' : 'dark'} theme
    </MntButton>
  );
}
```

If you only follow the system, you need no hook: set neither the attribute nor a class. `usePrefersDarkMode` tells you which theme that is when your code needs to know.

### Upgrading from 1.x

Version 2 needs Tailwind CSS 4. Remove `withMntConfig` from your `tailwind.config.*` (delete the file if it only wrapped `withMntConfig`), and add the two imports above.

## Usage Example

Here's a simple example demonstrating how to use some of the components in your React application:

```jsx
import React from 'react';
import { MntButton, MntInput, MntCodeBlock } from '@mountain-ui/react-components';

function App() {
  return (
    <div>
      <MntButton variant='solid'>Click me</MntButton>
      <MntInput type='text' placeholder='Enter text' />
      <MntCodeBlock language='jsx'>
        {`function example() {
  // Your code here
}`}
      </MntCodeBlock>
    </div>
  );
}

export default App;
```

## Components

For detailed information about each component, refer to the sub-pages:

### Atoms

- [MntButton](./src/components/atoms/Button)
- [MntCode](./src/components/atoms/Code)
- [MntIcon](./src/components/atoms/Icon)
- [MntInput](./src/components/atoms/Input)
- [MntBox](./src/components/atoms/Layout)
- [MntGrid](./src/components/atoms/Layout/Grid)
- [MntContainer](./src/components/atoms/Layout/Container)
- [MntList](./src/components/atoms/List)
- [MntListItem](./src/components/atoms/List)
- [MntTag](./src/components/atoms/Tag)
- [MntText](./src/components/atoms/Typography/Text)
- [MntParagraph](./src/components/atoms/Typography/Paragraph)
- [MntHeading](./src/components/atoms/Typography/Heading)
- [MntHeading](./src/components/atoms/Typography/Heading)
- [MntVisuallyHidden](./src/components/atoms/VisuallyHidden)

### Molecules

- [MntAccordion](./src/components/molecules/Accordion)
- [MntBreadcrumbs](./src/components/molecules/Breadcrumbs)
- [MntCodeBlock](./src/components/molecules/CodeBlock)
- [MntRangeInput](./src/components/molecules/RangeInput)
