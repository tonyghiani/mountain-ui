import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'jsdom',
    include: ['packages/**/*.test.{ts,tsx}'],
    setupFiles: ['./packages/react-components/tests/jest.setup.ts'],
  },
});
