import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/setupTests.js',
    css: true,
    globals: false,
    // Vitest owns co-located component tests under src/. tests/e2e/*.spec.js
    // are Playwright specs (a separate runner); tests/unit/*.test.js are
    // stubs for engines not yet built by other tasks — both stay excluded
    // until their owning task fills them in.
    include: ['src/**/*.{test,spec}.{js,jsx,ts,tsx}'],
  },
})
