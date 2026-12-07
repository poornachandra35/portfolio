import { sectionHead } from '../components/section-head.js';
import { icons } from '../components/icons.js';

export default function skills({ skillGroups }) {
  const cards = skillGroups
    .map(
      (group, index) => `
        <article class="skill-card reveal" style="--i: ${index % 3}">
          <div class="skill-card-head">
            <span class="skill-icon" aria-hidden="true">${icons[group.icon] || icons.code}</span>
            <h3 class="skill-title">${group.title}</h3>
          </div>
          <p class="skill-summary">${group.summary}</p>
          <ul class="skill-list">
            ${group.skills.map((skill) => `<li>${skill}</li>`).join('\n            ')}
          </ul>
        </article>`,
    )
    .join('');

  return `
  <section class="section skills" id="skills" aria-labelledby="skills-title">
    <div class="container">
      ${sectionHead({
        id: 'skills-title',
        index: '03',
        label: 'Skills',
        title: 'The stack I actually work in.',
        lede: 'Grouped by where each tool sits in a system — no percentage bars, just the technologies I have shipped with or built projects on.',
      })}
      <div class="skill-grid">
        ${cards}
      </div>
    </div>
  </section>`;
}
