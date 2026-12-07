import { createReadStream, existsSync, statSync } from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import { sectionPlugin } from './site/build/section-plugin.mjs';

const repoRoot = import.meta.dirname;

/**
 * GitHub Pages serves this repository from its root, so `documentation/` lives
 * there (it is too large to duplicate inside public/). This middleware serves
 * it during `npm run dev` so the project links work locally too.
 */
function documentationPlugin() {
  const types = {
    '.html': 'text/html; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.webp': 'image/webp',
    '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.svg': 'image/svg+xml',
  };

  return {
    name: 'root-documentation',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = (req.url || '').split('?')[0];
        if (!url.startsWith('/documentation/')) return next();

        const file = path.join(repoRoot, decodeURIComponent(url));
        if (!file.startsWith(path.join(repoRoot, 'documentation'))) return next();
        if (!existsSync(file) || !statSync(file).isFile()) return next();

        res.setHeader('Content-Type', types[path.extname(file).toLowerCase()] || 'application/octet-stream');
        createReadStream(file).pipe(res);
      });
    },
  };
}

export default defineConfig(({ command }) => ({
  root: 'site',
  // The site is published from a GitHub Pages project repository.
  base: command === 'build' ? '/portfolio/' : '/',
  publicDir: '../public',
  plugins: [sectionPlugin(), documentationPlugin()],
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    assetsDir: 'assets',
    assetsInlineLimit: 4096,
    target: 'es2020',
    reportCompressedSize: false,
  },
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: false,
  },
}));
