import { readFile } from 'node:fs/promises';
import path from 'node:path';

const REPO_ROOT = path.resolve(process.cwd(), '../..');

/** Reads the exact package example source referenced by a manifest. */
export async function readExampleSource(sourcePath: string): Promise<string> {
  const resolvedPath = path.resolve(REPO_ROOT, sourcePath);
  const isInsideRepo = resolvedPath.startsWith(`${REPO_ROOT}${path.sep}`);

  if (!isInsideRepo || !resolvedPath.endsWith('.tsx')) {
    throw new Error(`Invalid documentation example source path: ${sourcePath}`);
  }

  return readFile(resolvedPath, 'utf8');
}
