# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [1.0.7](https://github.com/tonyghiani/mountain-ui/compare/@mountain-ui/doc-tools@1.0.6...@mountain-ui/doc-tools@1.0.7) (2024-12-04)

**Note:** Version bump only for package @mountain-ui/doc-tools

## [1.0.6](https://github.com/tonyghiani/mountain-ui/compare/@mountain-ui/doc-tools@1.0.5...@mountain-ui/doc-tools@1.0.6) (2024-01-31)

**Note:** Version bump only for package @mountain-ui/doc-tools

## [1.0.5](https://github.com/tonyghiani/mountain-ui/compare/@mountain-ui/doc-tools@1.0.4...@mountain-ui/doc-tools@1.0.5) (2024-01-23)

**Note:** Version bump only for package @mountain-ui/doc-tools

## [1.0.4](https://github.com/tonyghiani/mountain-ui/compare/@mountain-ui/doc-tools@1.0.3...@mountain-ui/doc-tools@1.0.4) (2024-01-22)

**Note:** Version bump only for package @mountain-ui/doc-tools

## [1.0.3](https://github.com/tonyghiani/mountain-ui/compare/@mountain-ui/doc-tools@1.0.2...@mountain-ui/doc-tools@1.0.3) (2023-12-07)

**Note:** Version bump only for package @mountain-ui/doc-tools

## [1.0.2](https://github.com/tonyghiani/mountain-ui/compare/@mountain-ui/doc-tools@1.0.1...@mountain-ui/doc-tools@1.0.2) (2023-11-23)

**Note:** Version bump only for package @mountain-ui/doc-tools

## [1.0.1](https://github.com/tonyghiani/mountain-ui/compare/@mountain-ui/doc-tools@1.0.0...@mountain-ui/doc-tools@1.0.1) (2023-11-22)

**Note:** Version bump only for package @mountain-ui/doc-tools

# [1.0.0](https://github.com/tonyghiani/mountain-ui/compare/@mountain-ui/doc-tools@0.2.0...@mountain-ui/doc-tools@1.0.0) (2023-11-20)

**Note:** Version bump only for package @mountain-ui/doc-tools

## 2.1.0

### Minor Changes

- [#34](https://github.com/tonyghiani/mountain-ui/pull/34) [`eda7cb9`](https://github.com/tonyghiani/mountain-ui/commit/eda7cb942bc7aa670d46c49c75d16afd01409c8b) Thanks [@tonyghiani](https://github.com/tonyghiani)! - Support dark mode in every component.

  - `class="dark"` or `class="light"` on any element now sets the theme inside it, as `data-theme` does. The attribute wins when the two disagree on one element.
  - **Check this when upgrading:**
    - If your markup already uses a `dark` or `light` class for something else, those elements now change theme, and a `--c-*` override on `:root` no longer reaches inside them.
    - To switch by class, add `.dark` and `.light` to your own `--c-*` overrides, as in the README.
    - A toggle that only adds and removes `dark` cannot force light on a dark system. Set `light` when you remove `dark`.
  - The `MntSelect` arrow is lighter in dark mode.
  - `MntIcon` colours and the doc-tools `Button`, `Card` and `Code` have dark values.

## 2.0.0

### Major Changes

- [#28](https://github.com/tonyghiani/mountain-ui/pull/28) [`8120f60`](https://github.com/tonyghiani/mountain-ui/commit/8120f60bf942807bb562a76f79450774a1a72e76) Thanks [@tonyghiani](https://github.com/tonyghiani)! - Require React 19. The `react` and `react-dom` peer ranges move from `>=17` to `>=19`.

### Patch Changes

- [#28](https://github.com/tonyghiani/mountain-ui/pull/28) [`c55373c`](https://github.com/tonyghiani/mountain-ui/commit/c55373c98db6f50204f1f10b2bcb91288d351b89) Thanks [@tonyghiani](https://github.com/tonyghiani)! - Move to Tailwind CSS 4 with a CSS entry point.

  `@mountain-ui/react-components` now ships its theme tokens and component classes in `styles.css`, and `withMntConfig` is gone. `@mountain-ui/icons` now needs Tailwind CSS 4 as well. `@mountain-ui/doc-tools` moves to `react-mnt` 1.2.

  To migrate:

  1. Upgrade to Tailwind CSS 4.
  2. Remove `withMntConfig` from your `tailwind.config.*`, and delete the file if it only wrapped `withMntConfig`.
  3. Import the styles right after Tailwind in your main CSS file:

     ```css
     @import 'tailwindcss';
     @import '@mountain-ui/react-components/styles.css';
     ```

# 0.2.0 (2022-01-18)

### Bug Fixes

- **doc-tools:** 🐛 add grid to BaseElement ([5a211c3](https://github.com/tonyghiani/mountain-ui/commit/5a211c3ad2e3121f37565067e51332944c3e7b46))
- **doc-tools:** 🐛 add missing font-family ([d72c4ad](https://github.com/tonyghiani/mountain-ui/commit/d72c4adb5ca68ff4e9ead55597dd928b15361fb0))
- **doc-tools:** 🐛 update button color ([b941e81](https://github.com/tonyghiani/mountain-ui/commit/b941e8175852eeb424ee8a8cb50c8e67775a7917))

### Features

- **doc-tools:** 🎸 initial commit ([ac4c778](https://github.com/tonyghiani/mountain-ui/commit/ac4c778b9510b1b90f24259ac260957eab50961a))

## [0.10.2](https://github.com/tonyghiani/mountain-ui/compare/@mountain-ui/react-components@0.10.1...@mountain-ui/react-components@0.10.2) (2022-01-14)

### Bug Fixes

- **react-components:** 🐛 height for input ([861b4e5](https://github.com/tonyghiani/mountain-ui/commit/861b4e5c6819a263c08716ba26c85e0f19e60d30))

## [0.10.1](https://github.com/tonyghiani/mountain-ui/compare/@mountain-ui/react-components@0.10.0...@mountain-ui/react-components@0.10.1) (2022-01-14)

### Bug Fixes

- **react-components:** 🐛 fixed size tag and input ([7b107e4](https://github.com/tonyghiani/mountain-ui/commit/7b107e4eb1ce4aa708b8a18e54a72a7dcbefe1ee))

# [0.10.0](https://github.com/tonyghiani/mountain-ui/compare/@mountain-ui/react-components@0.9.4...@mountain-ui/react-components@0.10.0) (2022-01-13)

### Features

- **react-components:** 🎸 add Input component ([e14c53e](https://github.com/tonyghiani/mountain-ui/commit/e14c53e73d831957e80d47a51b3c4f0d341684ac))
- **react-components:** 🎸 add status to tag component ([798bfd6](https://github.com/tonyghiani/mountain-ui/commit/798bfd69ae7f4a45ffae73f674199ef78dbc97f8))

## [0.9.4](https://github.com/tonyghiani/mountain-ui/compare/@mountain-ui/react-components@0.9.3...@mountain-ui/react-components@0.9.4) (2021-12-27)

### Bug Fixes

- **react-components:** 🐛 update base font ([38fcb43](https://github.com/tonyghiani/mountain-ui/commit/38fcb43eb6bcd40f4ecbc2060f15ce98979c07f5))

## [0.9.3](https://github.com/tonyghiani/mountain-ui/compare/@mountain-ui/react-components@0.9.2...@mountain-ui/react-components@0.9.3) (2021-12-26)

### Bug Fixes

- **react-components:** 🐛 add missing global style ([6549905](https://github.com/tonyghiani/mountain-ui/commit/65499050bdee9593a2160653e2c25a27f14a214f))

## [0.9.2](https://github.com/tonyghiani/mountain-ui/compare/@mountain-ui/react-components@0.9.1...@mountain-ui/react-components@0.9.2) (2021-12-26)

### Bug Fixes

- **react-components:** 🐛 remove empty lines from codeblock ([9ddc3b8](https://github.com/tonyghiani/mountain-ui/commit/9ddc3b80bdfa2ea80d4cbe72bc5e965544faa460))
- **react-components:** 🐛 update Code display prop ([915f0ba](https://github.com/tonyghiani/mountain-ui/commit/915f0ba8724ea864629d976b7e5a8950d9941d78))

## [0.9.1](https://github.com/tonyghiani/mountain-ui/compare/@mountain-ui/react-components@0.9.0...@mountain-ui/react-components@0.9.1) (2021-12-14)

**Note:** Version bump only for package @mountain-ui/react-components

# [0.9.0](https://github.com/tonyghiani/mountain-ui/compare/@mountain-ui/react-components@0.8.3...@mountain-ui/react-components@0.9.0) (2021-12-08)

### Features

- **react-components:** 🎸 add cyan color ([a5a0bef](https://github.com/tonyghiani/mountain-ui/commit/a5a0bef21549cd58e6e3b14085443ed226a5fa01))

## [0.8.3](https://github.com/tonyghiani/mountain-ui/compare/@mountain-ui/react-components@0.8.2...@mountain-ui/react-components@0.8.3) (2021-11-17)

### Bug Fixes

- **react-components:** 🐛 adjust media queries and container ([d102ea1](https://github.com/tonyghiani/mountain-ui/commit/d102ea16ea63d31c2536bc3009f9e75abaf218fb))

## [0.8.2](https://github.com/tonyghiani/mountain-ui/compare/@mountain-ui/react-components@0.8.1...@mountain-ui/react-components@0.8.2) (2021-11-17)

### Bug Fixes

- **react-components:** 🐛 RangeInput aria-label thumb ([3abb113](https://github.com/tonyghiani/mountain-ui/commit/3abb113f6b19e5718eb340c1a338c1bd56435681))

## [0.8.1](https://github.com/tonyghiani/mountain-ui/compare/@mountain-ui/react-components@0.8.0...@mountain-ui/react-components@0.8.1) (2021-11-15)

### Bug Fixes

- **react-components:** 🐛 adjust tag sizes ([415d609](https://github.com/tonyghiani/mountain-ui/commit/415d609961de4ccd28bcdc29a3206792faa3b356))

# [0.8.0](https://github.com/tonyghiani/mountain-ui/compare/@mountain-ui/react-components@0.7.2...@mountain-ui/react-components@0.8.0) (2021-11-14)

### Features

- **react-components:** 🎸 add sizes Tag component ([635d52d](https://github.com/tonyghiani/mountain-ui/commit/635d52da9d451f9cdac27836e8e16e29dfe6353d))

## [0.7.2](https://github.com/tonyghiani/mountain-ui/compare/@mountain-ui/react-components@0.7.1...@mountain-ui/react-components@0.7.2) (2021-11-14)

### Bug Fixes

- **react-components:** 🐛 override variant props ([833da77](https://github.com/tonyghiani/mountain-ui/commit/833da77bea7553455892d71770ba51fefd4ea2bf))

## [0.7.1](https://github.com/tonyghiani/mountain-ui/compare/@mountain-ui/react-components@0.7.0...@mountain-ui/react-components@0.7.1) (2021-11-12)

### Bug Fixes

- **react-components:** 🐛 set css variables text ([4179bde](https://github.com/tonyghiani/mountain-ui/commit/4179bde54d8dab97944810205128b0c59be14c32))

# [0.7.0](https://github.com/tonyghiani/mountain-ui/compare/@mountain-ui/react-components@0.6.0...@mountain-ui/react-components@0.7.0) (2021-11-12)

### Features

- **react-components:** 🎸 add Tag component ([a0afb92](https://github.com/tonyghiani/mountain-ui/commit/a0afb92781332f63b0001963ae82ab48d66b50d4))

# [0.6.0](https://github.com/tonyghiani/mountain-ui/compare/@mountain-ui/react-components@0.5.1...@mountain-ui/react-components@0.6.0) (2021-11-12)

### Features

- **react-components:** 🎸 add color palette ([61bb3a7](https://github.com/tonyghiani/mountain-ui/commit/61bb3a7cab315393d41d8e1167bc3c5df7b13807))
- **react-components:** 🎸 restructure defaultTheme ([61cf414](https://github.com/tonyghiani/mountain-ui/commit/61cf4141e1914b6f3aff7280abcd3ef2b527333b))

## [0.5.1](https://github.com/tonyghiani/mountain-ui/compare/@mountain-ui/react-components@0.5.0...@mountain-ui/react-components@0.5.1) (2021-11-01)

### Bug Fixes

- **react-components:** 🐛 update text code size ([1404ed4](https://github.com/tonyghiani/mountain-ui/commit/1404ed463de2b8f9dbd83e45f622e106b834f002))

# [0.5.0](https://github.com/tonyghiani/mountain-ui/compare/@mountain-ui/react-components@0.4.0...@mountain-ui/react-components@0.5.0) (2021-10-31)

### Bug Fixes

- **react-components:** 🐛 wrong import ([e64c3b0](https://github.com/tonyghiani/mountain-ui/commit/e64c3b0feca8100b7953ad7ebdc1cc83b549c6b5))

### Features

- **react-components:** 🎸 add Code component ([428ac0b](https://github.com/tonyghiani/mountain-ui/commit/428ac0b5b4c41d0a0f5e7f266bd723c2182d07c3))
- **react-components:** 🎸 add native prop ([b581eb2](https://github.com/tonyghiani/mountain-ui/commit/b581eb2bbfc001ee287c8786d2ea034edc73d516))

# [0.4.0](https://github.com/tonyghiani/mountain-ui/compare/@mountain-ui/react-components@0.3.7...@mountain-ui/react-components@0.4.0) (2021-10-12)

### Bug Fixes

- **react-components:** 🐛 remove dependency cycle ([c60e9ac](https://github.com/tonyghiani/mountain-ui/commit/c60e9ac0c73b5297f5f83cb84a2bfdb712d6cc10))

### Features

- **react-components:** 🎸 add List component ([49af5e4](https://github.com/tonyghiani/mountain-ui/commit/49af5e4733f2464dc219d455fdff9d857d17f6e3))
- **react-components:** 🎸 add ListItem component ([a9da73d](https://github.com/tonyghiani/mountain-ui/commit/a9da73d721ecfc118bddfe73297b2e70ccaeea8f))

## [0.3.7](https://github.com/tonyghiani/mountain-ui/compare/@mountain-ui/react-components@0.3.6...@mountain-ui/react-components@0.3.7) (2021-09-28)

### Bug Fixes

- **react-components:** 🐛 add missing gradient property typograp ([6b1ec33](https://github.com/tonyghiani/mountain-ui/commit/6b1ec33aa24cbd02eb231ecb9f8f7d76a5dfec97))

## [0.3.6](https://github.com/tonyghiani/mountain-ui/compare/@mountain-ui/react-components@0.3.5...@mountain-ui/react-components@0.3.6) (2021-09-28)

### Bug Fixes

- **react-components:** 🐛 update website in readme ([1e4ab1d](https://github.com/tonyghiani/mountain-ui/commit/1e4ab1d73dd520e0a52a1c619e3ccae2e0655bad))

## [0.3.5](https://github.com/tonyghiani/mountain-ui/compare/@mountain-ui/react-components@0.3.4...@mountain-ui/react-components@0.3.5) (2021-09-28)

### Bug Fixes

- **react-components:** 🐛 allow colors on text ([dc7e8d0](https://github.com/tonyghiani/mountain-ui/commit/dc7e8d0100da2256118701efcbd906b02bbed277))

## [0.3.4](https://github.com/tonyghiani/mountain-ui/compare/@mountain-ui/react-components@0.3.3...@mountain-ui/react-components@0.3.4) (2021-08-04)

### Bug Fixes

- **react-components:** 🐛 set default color ([5d88865](https://github.com/tonyghiani/mountain-ui/commit/5d88865e04dc2c1fcfd12daceb6495118ddfc7c8))
- **react-components:** 🐛 set default text variant ([24198eb](https://github.com/tonyghiani/mountain-ui/commit/24198ebbd72fd4ef462820611adc3af666426fe6))

## [0.3.3](https://github.com/tonyghiani/mountain-ui/compare/@mountain-ui/react-components@0.3.2...@mountain-ui/react-components@0.3.3) (2021-08-03)

**Note:** Version bump only for package @mountain-ui/react-components

## [0.3.2](https://github.com/tonyghiani/mountain-ui/compare/@mountain-ui/react-components@0.3.1...@mountain-ui/react-components@0.3.2) (2021-07-07)

**Note:** Version bump only for package @mountain-ui/react-components

## [0.3.1](https://github.com/tonyghiani/mountain-ui/compare/@mountain-ui/react-components@0.3.0...@mountain-ui/react-components@0.3.1) (2021-07-07)

### Bug Fixes

- **react-components:** 🐛 make button cursor as pointer ([c14ebea](https://github.com/tonyghiani/mountain-ui/commit/c14ebea10c8233a5330135927d564ac9f37e4df2))

# [0.3.0](https://github.com/tonyghiani/mountain-ui/compare/@mountain-ui/react-components@0.2.4...@mountain-ui/react-components@0.3.0) (2021-05-21)

### Features

- **react-components:** 🎸 add RangeInput component ([94c92d3](https://github.com/tonyghiani/mountain-ui/commit/94c92d31c707cd5e55b1e5a6442e0ebd04f6cb2a))

## [0.2.4](https://github.com/tonyghiani/mountain-ui/compare/@mountain-ui/react-components@0.2.3...@mountain-ui/react-components@0.2.4) (2021-05-18)

### Bug Fixes

- **react-components:** 🐛 update theme breakpoints ([5723c8c](https://github.com/tonyghiani/mountain-ui/commit/5723c8c05d54e8a56209ed05404bda6654d5913a))

## [0.2.3](https://github.com/tonyghiani/mountain-ui/compare/@mountain-ui/react-components@0.2.2...@mountain-ui/react-components@0.2.3) (2021-05-13)

### Bug Fixes

- **react-components:** 🐛 update theme ([ae8309d](https://github.com/tonyghiani/mountain-ui/commit/ae8309dadc9077dab19d67cf65d850b51e6c5bb3))

## [0.2.2](https://github.com/tonyghiani/mountain-ui/compare/@mountain-ui/react-components@0.2.1...@mountain-ui/react-components@0.2.2) (2021-04-23)

### Bug Fixes

- **react-components:** 🐛 remove box width ([2d1655a](https://github.com/tonyghiani/mountain-ui/commit/2d1655a0d906af1a61d521b9aad9a080247380e8))

## [0.2.1](https://github.com/tonyghiani/mountain-ui/compare/@mountain-ui/react-components@0.2.0...@mountain-ui/react-components@0.2.1) (2021-04-23)

### Bug Fixes

- **react-components:** 🐛 add icon link variant ([a7e893f](https://github.com/tonyghiani/mountain-ui/commit/a7e893f4adeb0fb81fe29208c64ecfb8d525dfc9))

# [0.2.0](https://github.com/tonyghiani/mountain-ui/compare/@mountain-ui/react-components@0.1.1...@mountain-ui/react-components@0.2.0) (2021-04-23)

### Bug Fixes

- **react-components:** 🐛 remove dependency cycle ([fbe1964](https://github.com/tonyghiani/mountain-ui/commit/fbe1964d15e964b12053ff41db749ee151da0699))

### Features

- **react-components:** 🎸 add icon component ([cbdb1cc](https://github.com/tonyghiani/mountain-ui/commit/cbdb1ccc8ec73ec7043db59c025b1e20a7375aca))
- **react-components:** 🎸 add useTheme hook ([d63a0f9](https://github.com/tonyghiani/mountain-ui/commit/d63a0f9d9697e3e5e2dc78bbfadee0c167908d00))

## [0.1.1](https://github.com/tonyghiani/mountain-ui/compare/@mountain-ui/react-components@0.1.0...@mountain-ui/react-components@0.1.1) (2021-04-14)

### Bug Fixes

- **react-components:** 🐛 pass letter-spacing ([834ef9c](https://github.com/tonyghiani/mountain-ui/commit/834ef9c80240113392add2c8fbf441fd4e565584))

# 0.1.0 (2021-04-12)

### Bug Fixes

- **react-components:** 🐛 types build dir ([e42fd98](https://github.com/tonyghiani/mountain-ui/commit/e42fd98869a23c1a28ed245d85b8fea828ed5c41))

### Features

- **react-components:** 🎸 force first minor release ([ba61bd9](https://github.com/tonyghiani/mountain-ui/commit/ba61bd9907a247c53c0f7f6c2d93a2064c4eac10))
