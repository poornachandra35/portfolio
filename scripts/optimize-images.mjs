/**
 * Builds the optimised image set used by the site from the original artwork in
 * assets-src/. Run with `npm run assets` after replacing a source image.
 */
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const src = (name) => path.join(root, 'assets-src', name);
const out = (...parts) => path.join(root, 'public', 'assets', 'img', ...parts);

const webp = (pipe) => pipe.webp({ quality: 82, effort: 5, smartSubsample: true });

await webp(sharp(src('portrait-source.png')).resize({ width: 860, withoutEnlargement: true })).toFile(
  out('portrait.webp'),
);

const ogSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#080b11"/>
      <stop offset="0.55" stop-color="#0c111b"/>
      <stop offset="1" stop-color="#141a26"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.18" cy="0.12" r="0.75">
      <stop offset="0" stop-color="#f0a14a" stop-opacity="0.28"/>
      <stop offset="1" stop-color="#f0a14a" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <g stroke="#ffffff" stroke-opacity="0.045">
    ${Array.from({ length: 13 }, (_, i) => `<line x1="${i * 100}" y1="0" x2="${i * 100}" y2="630"/>`).join('')}
    ${Array.from({ length: 7 }, (_, i) => `<line x1="0" y1="${i * 100}" x2="1200" y2="${i * 100}"/>`).join('')}
  </g>
  <rect x="80" y="150" width="72" height="4" rx="2" fill="#f0a14a"/>
  <text x="80" y="248" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="74" font-weight="700" fill="#f4f6fb">Poornachandra S K</text>
  <text x="80" y="310" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="34" fill="#c8d0de">Java Developer · Spring Boot · Spring AI</text>
  <text x="80" y="380" font-family="Consolas, Menlo, monospace" font-size="24" fill="#f0a14a">Tata Consultancy Services</text>
  <text x="80" y="500" font-family="Consolas, Menlo, monospace" font-size="22" fill="#8b97aa">poornachandra35.github.io/portfolio</text>
</svg>`;

await sharp(Buffer.from(ogSvg)).jpeg({ quality: 88, mozjpeg: true }).toFile(out('og-image.jpg'));

console.log('Optimised images written to public/assets/img');
