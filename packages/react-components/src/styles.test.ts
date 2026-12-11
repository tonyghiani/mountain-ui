import { readdirSync, readFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { compile } from 'tailwindcss';

import { inlineCssImports } from '../scripts/inline_css_imports';

const require = createRequire(import.meta.url);
const STYLES_PATH = resolve(__dirname, 'styles.css');
const COMPONENTS_PATH = resolve(__dirname, 'components');

// Only Tailwind itself can be imported: the published file must not point at component CSS
// files, which do not exist in dist.
async function loadStylesheet(id: string) {
  if (id !== 'tailwindcss') {
    throw new Error(`Unresolved import in the published stylesheet: ${id}`);
  }

  const path = require.resolve('tailwindcss/index.css');

  return { path, base: dirname(path), content: await readFile(path, 'utf8') };
}

// styles.css ships uncompiled and only meets Tailwind in a consumer's build,
// so a utility Tailwind 4 no longer knows would break every consumer after release.
describe('styles.css', () => {
  it('compiles the published stylesheet with Tailwind 4', async () => {
    const css = `@import 'tailwindcss';\n${inlineCssImports(STYLES_PATH)}`;
    const compiler = await compile(css, { base: dirname(STYLES_PATH), loadStylesheet });

    expect(compiler.build([])).toContain('.mnt-btn-shade {');
  });

  it.each(['text', 'text-muted'])('keeps %s readable on the surface in both themes', token => {
    const source = readFileSync(STYLES_PATH, 'utf8');
    const [lightText, darkText] = getThemeColors(source, token).map(toRgb);
    const [lightSurface, darkSurface] = getThemeColors(source, 'surface').map(toRgb);

    // WCAG AA for normal text.
    expect(getContrast(lightText, lightSurface)).toBeGreaterThanOrEqual(4.5);
    expect(getContrast(darkText, darkSurface)).toBeGreaterThanOrEqual(4.5);
  });

  // The strongest tint a button's text sits on: hovered, inside an alert of the same colour.
  it.each(['accent', 'ok', 'warn', 'danger', 'active'])(
    'keeps a hovered %s shade button readable inside an alert',
    token => {
      const source = readFileSync(STYLES_PATH, 'utf8');
      const colors = getThemeColors(source, token).map(toRgb);
      const surfaces = getThemeColors(source, 'surface').map(toRgb);
      const buttonAlpha = getPercentage(
        'atoms/Button/Button.css',
        /mnt-btn-shade \{[^}]*hover:\[--mnt-btn-bg-alpha:(\d+)%\]/
      );
      const alertAlpha = getPercentage('atoms/Alert/Alert.css', /bg-danger\/(\d+)/);

      colors.forEach((color, theme) => {
        const alert = blend(color, surfaces[theme], alertAlpha);

        expect(getContrast(color, blend(color, alert, buttonAlpha))).toBeGreaterThanOrEqual(4.5);
      });
    }
  );
});

describe('theme selection', () => {
  let themedCss: string;

  beforeAll(async () => {
    const css = `@import 'tailwindcss';\n${inlineCssImports(STYLES_PATH)}`;
    const compiler = await compile(css, { base: dirname(STYLES_PATH), loadStylesheet });
    themedCss = compiler.build(['dark:underline']);
  });

  afterEach(() => {
    document.documentElement.removeAttribute('class');
  });

  it.each([
    ['light', '', 'class="dark"', '', 'dark'],
    ['light', '', 'class="dark"', 'class="light"', 'light'],
    ['light', '', 'class="light"', 'class="dark"', 'dark'],
    ['light', '', 'data-theme="dark"', 'class="light"', 'light'],
    ['light', '', '', 'class="dark" data-theme="light"', 'light'],
    ['light', '', '', 'class="light" data-theme="dark"', 'dark'],
    // Tokens and dark: have to agree when both classes are set.
    ['light', '', '', 'class="dark light"', 'dark'],
    ['dark', '', '', '', 'dark'],
    ['dark', 'light', '', '', 'light']
  ])(
    'themes a %s system with <html class="%s"><div %s><div %s> as %s',
    (system, rootClass, outer, inner, theme) => {
      // jsdom takes the preferred colour scheme from this meta tag.
      document.head.innerHTML = `<meta name="color-scheme" content="${system}"><style>${themedCss}</style>`;
      document.documentElement.className = rootClass;
      document.body.innerHTML = `
        <div data-theme="dark" id="dark"></div>
        <div data-theme="light" id="light"></div>
        <div ${outer}><div ${inner}><p class="dark:underline" id="probe"></p></div></div>`;
      const getStyle = (id: string) => getComputedStyle(document.getElementById(id)!);
      const probe = getStyle('probe');

      expect(probe.getPropertyValue('--c-accent')).toBe(
        getStyle(theme).getPropertyValue('--c-accent')
      );
      expect(probe.getPropertyValue('text-decoration-line') === 'underline').toBe(theme === 'dark');
    }
  );
});

// A palette step or a fixed colour looks the same in both themes, so one of the two breaks.
describe('component colours', () => {
  it('come from semantic tokens rather than the palette', () => {
    const rawColor =
      /\b(?:text|bg|border(?:-[setblrxy])?|outline|ring|from|via|to|accent|fill|stroke)-(?:(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d+|white|black|light)\b|--color-(?:[a-z]+-\d+|light|dark)\b|\btext-dark\b/g;

    const offenders = readdirSync(COMPONENTS_PATH, { recursive: true, encoding: 'utf8' })
      .filter(file => /\.(?:css|tsx?)$/.test(file) && !/\.(?:stories|test)\./.test(file))
      .flatMap(file =>
        Array.from(
          readFileSync(resolve(COMPONENTS_PATH, file), 'utf8').matchAll(rawColor),
          ([match]) => `${file}: ${match}`
        )
      );

    expect(offenders).toEqual([]);
  });
});

/** The light and dark values of a token, in that order, following one level of `var()`. */
function getThemeColors(source: string, token: string) {
  const values = Array.from(
    source.matchAll(new RegExp(`--c-${token}: ([^;]+);`, 'g')),
    ([, value]) => value
  );

  expect(values).toHaveLength(2);

  return values.map(value => {
    const reference = value.match(/^var\((--[\w-]+)\)$/)?.[1];

    return reference ? source.match(new RegExp(`${reference}: ([^;]+);`))![1] : value;
  });
}

function getPercentage(componentFile: string, pattern: RegExp) {
  return (
    Number(readFileSync(resolve(COMPONENTS_PATH, componentFile), 'utf8').match(pattern)![1]) / 100
  );
}

/** Converts an `hsl(h, s%, l%)` colour to RGB channels between 0 and 1. */
function toRgb(color: string) {
  const [hue, saturation, lightness] = color.match(/[\d.]+/g)!.map(Number);
  const chroma = (saturation / 100) * Math.min(lightness / 100, 1 - lightness / 100);

  return [0, 8, 4].map(offset => {
    const k = (offset + hue / 30) % 12;

    return lightness / 100 - chroma * Math.max(-1, Math.min(k - 3, 9 - k, 1));
  });
}

/** The colour seen when `top` covers `bottom` at the given opacity. */
function blend(top: number[], bottom: number[], alpha: number) {
  return top.map((channel, index) => alpha * channel + (1 - alpha) * bottom[index]);
}

/** WCAG 2 contrast ratio of two RGB colours. */
function getContrast(first: number[], second: number[]) {
  const [darker, lighter] = [getLuminance(first), getLuminance(second)].sort((a, b) => a - b);

  return (lighter + 0.05) / (darker + 0.05);
}

function getLuminance(rgb: number[]) {
  const [red, green, blue] = rgb.map(channel =>
    channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  );

  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}
