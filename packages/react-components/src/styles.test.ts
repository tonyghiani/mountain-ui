// @vitest-environment node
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
    const [lightText, darkText] = getThemeColors(source, token);
    const [lightSurface, darkSurface] = getThemeColors(source, 'surface');

    // WCAG AA for normal text.
    expect(getContrast(lightText, lightSurface)).toBeGreaterThanOrEqual(4.5);
    expect(getContrast(darkText, darkSurface)).toBeGreaterThanOrEqual(4.5);
  });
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

/** WCAG 2 contrast ratio of two `hsl(h, s%, l%)` colours. */
function getContrast(first: string, second: string) {
  const [darker, lighter] = [getLuminance(first), getLuminance(second)].sort((a, b) => a - b);

  return (lighter + 0.05) / (darker + 0.05);
}

function getLuminance(color: string) {
  const [hue, saturation, lightness] = color.match(/[\d.]+/g)!.map(Number);
  const chroma = (saturation / 100) * Math.min(lightness / 100, 1 - lightness / 100);

  const [red, green, blue] = [0, 8, 4].map(offset => {
    const k = (offset + hue / 30) % 12;
    const channel = lightness / 100 - chroma * Math.max(-1, Math.min(k - 3, 9 - k, 1));

    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });

  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}
