/*
 * Author: Fahim Arsad Nafis
 * SWE 642 - Assignment 4
 *
 * Vite settings for the React app. Vite runs the dev server on port 5173 and builds the app
 * for production.
 */

import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
});
