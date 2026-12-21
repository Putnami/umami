import { fileURLToPath } from 'node:url';
import replace from '@rollup/plugin-replace';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [
    replace({
      __COLLECT_API_HOST__: '',
      __COLLECT_API_ENDPOINT__: '/api/send',
      delimiters: ['', ''],
      preventAssignment: true,
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  test: {
    environment: 'jsdom',
    include: ['src/tracker/**/*.test.ts', 'src/recorder/**/*.test.{ts,js}', 'tests/api/coverage/**/*.test.ts'],
  },
});
