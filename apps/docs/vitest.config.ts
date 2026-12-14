import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

const fromApp = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      '@mountain-ui-package-docs/icons': fromApp('../../packages/icons/docs/manifest'),
      '@mountain-ui-package-docs/react-components': fromApp(
        '../../packages/react-components/docs/manifest'
      ),
      '@mountain-ui-package-docs/react-hooks': fromApp('../../packages/react-hooks/docs/manifest'),
      '@mountain-ui-package-docs/utils': fromApp('../../packages/utils/docs/manifest'),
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
