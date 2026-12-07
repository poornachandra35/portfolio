import { defineConfig } from 'vite';
import { sectionPlugin } from './build/section-plugin.mjs';

/**
 * The site is published from a GitHub Pages project repository, so every
 * generated asset URL has to be prefixed with /portfolio/. During local
 * development we serve from the root instead.
 */
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/portfolio/' : '/',
  plugins: [sectionPlugin()],
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
    target: 'es2020',
    reportCompressedSize: false,
  },
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: false,
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
  },
}));
