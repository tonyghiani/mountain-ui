// @vitest-environment node
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { compile } from 'tailwindcss';

const require = createRequire(import.meta.url);
const STYLES_PATH = resolve(__dirname, 'styles.css');

async function loadStylesheet(id: string, base: string) {
  const path = id === 'tailwindcss' ? require.resolve('tailwindcss/index.css') : resolve(base, id);

  return { path, base: dirname(path), content: await readFile(path, 'utf8') };
}

// styles.css ships uncompiled and only meets Tailwind in a consumer's build,
// so a utility Tailwind 4 no longer knows would break every consumer after release.
describe('styles.css', () => {
  it('compiles the component classes with Tailwind 4', async () => {
    const css = `@import 'tailwindcss';\n${await readFile(STYLES_PATH, 'utf8')}`;
    const compiler = await compile(css, { base: dirname(STYLES_PATH), loadStylesheet });

    expect(compiler.build([])).toContain('.mnt-btn-shade {');
  });
});
