/**
 * GitHub Pages for this repository deploys the root of the main branch, so the
 * production build is published back to the repository root:
 *
 *   index.html, assets/index-*.css, assets/index-*.js, favicon.*, robots.txt,
 *   sitemap.xml, assets/img, assets/resume, assets/certificates
 *
 * The source stays in site/ and public/; `documentation/` already lives at the
 * root and is left untouched.
 */
import { cp, readdir, rm } from 'node:fs/promises';
import path from 'node:path';

const repoRoot = path.resolve(import.meta.dirname, '..');
const dist = path.join(repoRoot, 'dist');
const assets = path.join(repoRoot, 'assets');

// Remove hashed bundles from the previous build so they do not pile up.
const stale = /^index-[^/]+\.(js|css)$/;
for (const file of await readdir(assets, { withFileTypes: true }).catch(() => [])) {
  if (file.isFile() && stale.test(file.name)) {
    await rm(path.join(assets, file.name));
  }
}

// Mirror dist/ into the repository root (index.html, assets/, favicon, robots…).
await cp(dist, repoRoot, { recursive: true, force: true });

console.log('Published dist/ to the repository root for GitHub Pages');
