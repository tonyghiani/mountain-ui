import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import macrosPlugin from 'vite-plugin-babel-macros';
import viteTsconfigPaths from 'vite-tsconfig-paths';

import packageJson from './package.json';

const RELATIVE_CSS_IMPORT = /^@import\s+['"](\.{1,2}\/[^'"]+\.css)['"];\s*$/gm;

/**
 * Replaces the relative @import rules of a CSS file with the content of the imported files,
 * so the published stylesheet is a single file.
 */
function inlineCssImports(file: string): string {
  return readFileSync(file, 'utf8').replace(RELATIVE_CSS_IMPORT, (_rule, path: string) =>
    inlineCssImports(resolve(dirname(file), path)).trim()
  );
}

/**
 * Emits src/styles.css next to the ESM build, unprocessed, for the consumer's Tailwind to compile.
 * Its @source points at ./components, which matches the built components in dist/esm.
 */
function mntStyles(): Plugin {
  let isLibraryBuild = false;

  return {
    name: 'mnt-styles',
    apply: 'build',
    configResolved(config) {
      // Storybook builds through this config too, and has no use for the published stylesheet.
      isLibraryBuild = Boolean(config.build.lib);
    },
    generateBundle(options) {
      if (!isLibraryBuild || options.format !== 'es') {
        return;
      }

      this.emitFile({
        type: 'asset',
        fileName: 'styles.css',
        source: inlineCssImports(resolve('src', 'styles.css'))
      });
    }
  };
}

export default defineConfig(() => ({
  plugins: [react(), macrosPlugin(), viteTsconfigPaths(), tailwindcss(), mntStyles()],
  build: {
    minify: false,
    lib: {
      entry: resolve('src', 'index.ts'),
      name: 'Mountain UI React components',
      fileName: (_format, name) => `${name}.js`
    },
    rollupOptions: {
      output: [
        {
          dir: 'dist/esm',
          format: 'es',
          preserveModules: true,
          preserveModulesRoot: 'src'
        },
        {
          dir: 'dist/cjs',
          format: 'cjs',
          preserveModules: true,
          preserveModulesRoot: 'src'
        }
      ],
      external: [
        ...Object.keys(packageJson.dependencies).map(dep => new RegExp(dep)), // don't bundle dependencies
        ...Object.keys(packageJson.peerDependencies), // don't bundle peerDependencies
        /^node:.*/, // don't bundle built-in Node.js modules (use protocol imports!),
        'react/jsx-runtime'
      ]
    }
  }
}));
