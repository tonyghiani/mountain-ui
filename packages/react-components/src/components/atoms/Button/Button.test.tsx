import React from 'react';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { cleanup, render, screen } from '@testing-library/react';
import { compile } from 'tailwindcss';

import { inlineCssImports } from '../../../../scripts/inline_css_imports';

import { MntButton } from './Button';

const require = createRequire(import.meta.url);
const STYLES_PATH = resolve(__dirname, '../../../styles.css');

async function loadStylesheet() {
  const path = require.resolve('tailwindcss/index.css');

  return { path, base: dirname(path), content: await readFile(path, 'utf8') };
}

describe('MntButton', () => {
  const style = document.createElement('style');

  // The accessible name depends on the loading styles, so jsdom needs the real stylesheet.
  beforeAll(async () => {
    const css = `@import 'tailwindcss';\n${inlineCssImports(STYLES_PATH)}`;
    const compiler = await compile(css, { base: dirname(STYLES_PATH), loadStylesheet });
    style.textContent = compiler.build([]);
    document.head.append(style);
  });

  afterEach(cleanup);
  afterAll(() => style.remove());

  it('keeps its accessible name while loading', () => {
    render(<MntButton isLoading>Save changes</MntButton>);

    expect(screen.getByRole('button', { name: 'Save changes' }).getAttribute('aria-busy')).toBe(
      'true'
    );
  });

  it('keeps the aria-busy a caller sets without isLoading', () => {
    render(<MntButton aria-busy>Save changes</MntButton>);

    expect(screen.getByRole('button').getAttribute('aria-busy')).toBe('true');
  });
});
