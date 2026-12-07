import { defineConfig } from 'vite';

// BASE_PATH is set by the GitHub Pages workflow (e.g. /portfolio/)
export default defineConfig({
  base: process.env.BASE_PATH || '/',
});
