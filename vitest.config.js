import { defineConfig } from 'vitest/config';

// Keep the test runner's Vite separate from the app's pinned Vite 5 toolchain.
export default defineConfig({
  test: { environment: 'node', include: ['src/**/*.test.{js,jsx}'] },
});
