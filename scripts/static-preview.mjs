/**
 * Dependency-free server that mirrors how GitHub Pages serves this repository:
 * /portfolio/ is the site root and the published files live at the repo root.
 *
 *   node scripts/static-preview.mjs [port]
 */
import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import path from 'node:path';

const port = Number(process.argv[2] || 4173);
const root = path.resolve(import.meta.dirname, '..');
const prefix = '/portfolio';

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.pdf': 'application/pdf',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

const server = createServer((req, res) => {
  const url = decodeURIComponent((req.url || '/').split('?')[0]);
  if (!url.startsWith(prefix)) {
    res.writeHead(302, { Location: `${prefix}/` });
    res.end();
    return;
  }

  let relative = url.slice(prefix.length) || '/';
  if (relative.endsWith('/')) relative += 'index.html';

  const file = path.join(root, relative);
  if (!file.startsWith(root) || !existsSync(file) || statSync(file).isDirectory()) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
    return;
  }

  res.writeHead(200, {
    'Content-Type': types[path.extname(file).toLowerCase()] || 'application/octet-stream',
    'Cache-Control': 'no-cache',
  });
  createReadStream(file).pipe(res);
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Serving the published site at http://127.0.0.1:${port}${prefix}/`);
});
