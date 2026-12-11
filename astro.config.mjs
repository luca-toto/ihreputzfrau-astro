// @ts-check
import { defineConfig } from 'astro/config';

// SITE und BASE werden beim Deployment (GitHub Actions) gesetzt.
// Lokal läuft die Seite unter "/".
export default defineConfig({
  site: process.env.SITE || 'http://localhost:4321',
  base: process.env.BASE || '/',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
