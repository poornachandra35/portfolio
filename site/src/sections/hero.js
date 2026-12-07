import { icons } from '../components/icons.js';

/**
 * Abstract "intelligence graph" that replaces the portrait slot in the hero:
 * a Java/Spring core wired to the systems around it, drawn in SVG so it scales
 * cleanly and needs no image assets.
 */
const orbitNodes = [
  { label: 'Java', x: 94.6, y: 199.8, lx: 82, ly: 204, anchor: 'end', delay: '0s' },
  { label: 'Spring AI', x: 199.8, y: 94.6, lx: 199.8, ly: 80, anchor: 'middle', delay: '0.6s' },
  { label: 'Kafka', x: 373.1, y: 125.2, lx: 386, ly: 129, anchor: 'start', delay: '1.2s' },
  { label: 'PostgreSQL', x: 425.4, y: 320.2, lx: 413, ly: 324, anchor: 'end', delay: '1.8s' },
  { label: 'Docker', x: 290.6, y: 433.3, lx: 290.6, ly: 452, anchor: 'middle', delay: '2.4s' },
  { label: 'RAG', x: 125.2, y: 373.1, lx: 112, ly: 377, anchor: 'end', delay: '3s' },
];

const linkMarkup = orbitNodes
  .map(
    (node, index) => `
        <line class="hg-link" x1="260" y1="260" x2="${node.x}" y2="${node.y}" pathLength="100" />
        <line class="hg-trace" x1="260" y1="260" x2="${node.x}" y2="${node.y}" pathLength="100" style="animation-delay: ${index * 0.7}s" />`,
  )
  .join('');

const nodeMarkup = orbitNodes
  .map(
    (node) => `
        <g class="hg-node" style="--d: ${node.delay}">
          <circle class="hg-halo" cx="${node.x}" cy="${node.y}" r="4" />
          <circle class="hg-dot" cx="${node.x}" cy="${node.y}" r="3.2" />
          <text class="hg-label" x="${node.lx}" y="${node.ly}" text-anchor="${node.anchor}">${node.label}</text>
        </g>`,
  )
  .join('');

const graph = `
      <div class="hero-visual reveal" aria-hidden="true">
        <svg class="hero-graph" viewBox="0 0 520 520" focusable="false">
          <defs>
            <linearGradient id="hgStroke" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stop-color="#1d4ed8" />
              <stop offset="1" stop-color="#0891b2" />
            </linearGradient>
            <radialGradient id="hgCoreFill" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stop-color="#2f5fe0" stop-opacity="0.18" />
              <stop offset="1" stop-color="#0891b2" stop-opacity="0.02" />
            </radialGradient>
          </defs>

          <circle class="hg-aura" cx="260" cy="260" r="196" />
          <circle class="hg-orbit hg-orbit--outer" cx="260" cy="260" r="176" />
          <circle class="hg-orbit hg-orbit--inner" cx="260" cy="260" r="128" />

          <g class="hg-links">${linkMarkup}
          </g>

          <g class="hg-core">
            <circle class="hg-core-glow" cx="260" cy="260" r="64" />
            <polygon class="hg-hex" points="312,260 286,305 234,305 208,260 234,215 286,215" />
            <circle class="hg-core-ring" cx="260" cy="260" r="30" />
            <g class="hg-neural">
              <line x1="260" y1="250" x2="250" y2="271" />
              <line x1="260" y1="250" x2="270" y2="271" />
              <line x1="250" y1="271" x2="270" y2="271" />
              <circle cx="260" cy="250" r="3" />
              <circle cx="250" cy="271" r="3" />
              <circle cx="270" cy="271" r="3" />
            </g>
          </g>

          <g class="hg-nodes">${nodeMarkup}
          </g>

          <g class="hg-tokens">
            <text x="44" y="68">{ }</text>
            <text x="476" y="72" text-anchor="end">&lt;/&gt;</text>
            <text x="44" y="472">01</text>
            <text x="476" y="468" text-anchor="end">AI</text>
          </g>
        </svg>
      </div>`;

export default function hero({ profile }) {
  return `
  <section class="hero" id="home" aria-labelledby="hero-title">
    <div class="hero-backdrop" aria-hidden="true">
      <span class="hero-grid"></span>
      <span class="hero-glow hero-glow--blue"></span>
      <span class="hero-glow hero-glow--cyan"></span>
    </div>

    <div class="container hero-inner">
      <div class="hero-copy">
        <p class="hero-status">
          <span class="status-dot" aria-hidden="true"></span>
          Java Developer at <strong>${profile.company}</strong>
        </p>

        <h1 class="hero-title" id="hero-title">
          Poornachandra<br /><span class="hero-title-accent">S&nbsp;K</span>
        </h1>

        <p class="hero-role">
          <span class="hero-role-text" data-typewriter data-roles="${profile.roles.join('|')}">${profile.roles[0]}</span><span class="hero-caret" aria-hidden="true"></span>
        </p>

        <p class="hero-intro">${profile.heroIntro}</p>

        <div class="hero-actions">
          <a class="btn btn--primary" href="#projects">
            Explore my work
            ${icons.arrowUpRight}
          </a>
          <a class="btn btn--ghost" href="${profile.resume}" download>
            ${icons.download}
            Download resume
          </a>
        </div>

        <dl class="hero-meta">
          <div>
            <dt>Focus</dt>
            <dd>Java · Spring Boot · Spring AI</dd>
          </div>
          <div>
            <dt>Based in</dt>
            <dd>Bengaluru, India</dd>
          </div>
        </dl>
      </div>
${graph}
    </div>
  </section>`;
}
