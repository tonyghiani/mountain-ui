// @vitest-environment node
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { compile } from 'tailwindcss';

import { inlineCssImports } from '../scripts/inline_css_imports';

const require = createRequire(import.meta.url);
const STYLES_PATH = resolve(__dirname, 'styles.css');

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
});
