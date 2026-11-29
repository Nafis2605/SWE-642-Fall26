/*
 * Author: Fahim Arsad Nafis
 * SWE 642 - Assignment 4
 *
 * Vite settings for the React app. Vite runs the dev server on port 5173 and builds the app
 * for production. The "test" part sets up Vitest for the frontend tests.
 */

import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',          // a fake browser page, so components can be drawn in tests
    globals: true,                 // lets tests use describe, it and expect without importing them
    setupFiles: './src/setupTests.js'
  }
});
