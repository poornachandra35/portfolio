import { sectionHead } from '../components/section-head.js';
import { icons } from '../components/icons.js';

function projectLinks(project, { compact = false } = {}) {
  const links = [];
  if (project.links.github) {
    links.push(
      `<a class="link-btn" href="${project.links.github}" target="_blank" rel="noopener noreferrer" aria-label="${project.name} source code on GitHub">${icons.github}<span>${compact ? 'Source' : 'View source'}</span></a>`,
    );
  }
  if (project.links.live) {
    links.push(
      `<a class="link-btn" href="${project.links.live}" target="_blank" rel="noopener noreferrer" aria-label="${project.name} live demo">${icons.external}<span>${compact ? 'Live' : 'Live demo'}</span></a>`,
    );
  }
  if (project.links.docs) {
    links.push(
      `<a class="link-btn" href="${project.links.docs}" target="_blank" rel="noopener noreferrer" aria-label="${project.name} technical documentation">${icons.external}<span>Documentation</span></a>`,
    );
  }
  return links.join('');
}

function featuredCard(project) {
  return `
        <article class="featured-card reveal" data-categories="${project.categories.join(' ')}">
          <div class="featured-body">
            <span class="chip chip--accent">${project.badge}</span>
            <h3 class="featured-title">${project.name}</h3>
            <p class="featured-summary">${project.summary}</p>
            <p class="featured-note">${project.description}</p>
            <ul class="featured-points">
              ${project.points.map((point) => `<li>${point}</li>`).join('\n              ')}
            </ul>
            <ul class="tag-list tag-list--sm" aria-label="Technologies used">
              ${project.tech.map((tech) => `<li class="tag">${tech}</li>`).join('')}
            </ul>
            <div class="featured-links">${projectLinks(project)}</div>
          </div>
          <aside class="featured-metrics">
            <p class="metrics-label">At a glance</p>
            <dl class="metrics-list">
              ${project.metrics
                .map(
                  (metric) => `<div class="metric"><dt>${metric.value}</dt><dd>${metric.label}</dd></div>`,
                )
                .join('\n              ')}
            </dl>
          </aside>
        </article>`;
}

function projectCard(project, index) {
  return `
        <article class="project-card reveal" data-categories="${project.categories.join(' ')}" style="--i: ${index % 3}">
          <div class="project-card-head">
            <h3 class="project-name">${project.name}</h3>
            <span class="project-index" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
          </div>
          <p class="project-summary">${project.summary}</p>
          ${
            project.points
              ? `<ul class="project-points">${project.points.map((point) => `<li>${point}</li>`).join('')}</ul>`
              : ''
          }
          <ul class="tag-list tag-list--sm" aria-label="Technologies used">
            ${project.tech.map((tech) => `<li class="tag">${tech}</li>`).join('')}
          </ul>
          <div class="project-links">${projectLinks(project, { compact: true })}</div>
        </article>`;
}

export default function projectsSection({ projects, projectFilters }) {
  const featured = projects.filter((project) => project.featured);
  const rest = projects.filter((project) => !project.featured);

  const filters = projectFilters
    .map(
      (filter, index) =>
        `<button class="filter-btn${index === 0 ? ' is-active' : ''}" type="button" data-filter="${filter.id}" aria-pressed="${index === 0}">${filter.label}</button>`,
    )
    .join('\n          ');

  return `
  <section class="section projects" id="projects" aria-labelledby="projects-title">
    <div class="container">
      ${sectionHead({
        id: 'projects-title',
        index: '04',
        label: 'Projects',
        title: 'Systems built end to end.',
        lede: 'Distributed backends, AI-integrated services and a few smaller builds. Every project below links to its repository — the architecture is the interesting part.',
      })}

      <div class="project-filters" role="group" aria-label="Filter projects by type">
          ${filters}
      </div>

      <div class="featured-list" data-projects>
        ${featured.map(featuredCard).join('')}
      </div>

      <div class="project-grid" data-projects>
        ${rest.map(projectCard).join('')}
      </div>

      <p class="projects-empty" data-projects-empty hidden>No projects in this category yet — try another filter.</p>
    </div>
  </section>`;
}
