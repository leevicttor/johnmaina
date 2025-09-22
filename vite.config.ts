/// <reference types="vitest" />

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// https://vite.dev/config/
export default defineConfig({
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './setupTests.ts',
  },
  plugins: [react(), tailwindcss()],
  server: {
    hmr: true,
    open: true,
    port: 5010,
    watch: {
      usePolling: true,
      ignored: ['**/coverage/**', '**/node_modules/**'],
    },
  },
});
