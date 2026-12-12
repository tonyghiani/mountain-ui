import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

const fromApp = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      '@mountain-ui/react-components': fromApp('../../packages/react-components/src'),
      '@mountain-ui/react-hooks': fromApp('../../packages/react-hooks/src'),
      '@mountain-ui/utils': fromApp('../../packages/utils/src')
    }
  },
  test: {
    globals: true,
    environment: 'jsdom',
    include: ['**/*.test.{ts,tsx}'],
    exclude: ['node_modules', 'out', '.next']
  }
});
