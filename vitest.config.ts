import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

const fromRoot = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  // Tests read the linked packages from source, so they need no build and never see a stale one.
  resolve: {
    alias: {
      '@mountain-ui/react-hooks': fromRoot('./packages/react-hooks/src'),
      '@mountain-ui/utils': fromRoot('./packages/utils/src')
    }
  },
  test: {
    globals: true,
    environment: 'jsdom',
    include: ['packages/**/*.test.{ts,tsx}'],
    setupFiles: ['./packages/react-components/tests/jest.setup.ts']
  }
});
