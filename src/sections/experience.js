import { sectionHead } from '../components/section-head.js';
import { icons } from '../components/icons.js';

export default function experienceSection({ experience }) {
  const items = experience
    .map(
      (job) => `
        <li class="timeline-item reveal${job.current ? ' timeline-item--current' : ''}">
          <div class="timeline-marker" aria-hidden="true"></div>
          <article class="timeline-card">
            <header class="timeline-head">
              <div>
                <p class="timeline-period">${job.period}</p>
                <h3 class="timeline-role">${job.role}</h3>
                <p class="timeline-org">${job.company}<span class="timeline-loc">${job.location}</span></p>
              </div>
              ${job.current ? `<span class="chip chip--current">${icons.check}Current</span>` : ''}
            </header>
            <p class="timeline-summary">${job.summary}</p>
            <ul class="timeline-points">
              ${job.points.map((point) => `<li>${point}</li>`).join('\n              ')}
            </ul>
            <ul class="tag-list" aria-label="Technologies used">
              ${job.tech.map((tech) => `<li class="tag">${tech}</li>`).join('')}
            </ul>
          </article>
        </li>`,
    )
    .join('');

  return `
  <section class="section experience" id="experience" aria-labelledby="experience-title">
    <div class="container">
      ${sectionHead({
        id: 'experience-title',
        index: '02',
        label: 'Experience',
        title: 'Where I have worked and what I built there.',
        lede: 'A working developer first, still a student of the stack — every role below added a layer to how I design Java systems.',
      })}
      <ol class="timeline">
        ${items}
      </ol>
    </div>
  </section>`;
}
