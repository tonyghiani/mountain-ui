import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const RELATIVE_CSS_IMPORT = /^@import\s+['"](\.{1,2}\/[^'"]+\.css)['"];\s*$/gm;

/**
 * Returns the content of a CSS file with its relative `@import './x.css';` rules replaced by the
 * imported files' content, recursively. Imports in any other form are left as they are.
 */
export function inlineCssImports(file: string): string {
  return readFileSync(file, 'utf8').replace(RELATIVE_CSS_IMPORT, (_rule, path: string) =>
    inlineCssImports(resolve(dirname(file), path)).trim()
  );
}
