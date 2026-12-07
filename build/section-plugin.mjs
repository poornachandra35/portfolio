import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataModules = ['profile', 'experience', 'skills', 'projects', 'education', 'certifications'];

/**
 * Expands `<!-- include:section-name -->` comments in index.html by running the
 * matching module in src/sections. Each section receives the portfolio data
 * (from src/data) and returns static HTML, so the deployed page contains real
 * markup — good for SEO and for visitors without JavaScript.
 */
export function sectionPlugin() {
  let version = 0;

  async function loadData() {
    const data = {};
    version += 1;

    for (const name of dataModules) {
      const file = path.join(root, 'src', 'data', `${name}.js`);
      const mod = await import(`${pathToFileURL(file).href}?v=${version}`);
      Object.assign(data, mod);
    }

    return data;
  }

  async function renderSections(html) {
    const markers = [...html.matchAll(/<!--\s*include:([a-z0-9-]+)\s*-->/g)].map((m) => m[1]);
    if (!markers.length) return html;

    const data = await loadData();
    let output = html;

    for (const name of markers) {
      const file = path.join(root, 'src', 'sections', `${name}.js`);
      if (!existsSync(file)) throw new Error(`[sections] Missing section module: src/sections/${name}.js`);

      const mod = await import(`${pathToFileURL(file).href}?v=${version}`);
      if (typeof mod.default !== 'function') {
        throw new Error(`[sections] src/sections/${name}.js must export a default function`);
      }

      const markup = mod.default(data);
      output = output.replace(new RegExp(`<!--\\s*include:${name}\\s*-->`), () => markup);
    }

    return output;
  }

  return {
    name: 'portfolio-sections',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) => renderSections(html),
    },
    handleHotUpdate({ file, server }) {
      const normalized = file.replace(/\\/g, '/');

      if (normalized.includes('/src/sections/') || normalized.includes('/src/data/')) {
        server.ws.send({ type: 'full-reload' });
        return [];
      }

      return undefined;
    },
  };
}
