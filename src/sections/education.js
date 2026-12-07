import { sectionHead } from '../components/section-head.js';
import { icons } from '../components/icons.js';

export default function educationSection({ education, achievements }) {
  const cards = education
    .map(
      (item) => `
        <article class="edu-card reveal">
          <p class="edu-period">${item.period}</p>
          <h3 class="edu-degree">${item.degree}</h3>
          <p class="edu-institution">${item.institution}</p>
          <p class="edu-affiliation">${item.affiliation}</p>
          <ul class="edu-meta">
            <li>${icons.pin}<span>${item.location}</span></li>
            <li>${icons.check}<span>${item.grade}</span></li>
          </ul>
        </article>`,
    )
    .join('');

  const highlights = achievements
    .map(
      (item) => `
        <li class="achievement">
          <span class="achievement-icon" aria-hidden="true">${icons[item.icon] || icons.trophy}</span>
          <span>
            <strong>${item.title}</strong>
            <span class="achievement-meta">${item.meta}</span>
          </span>
        </li>`,
    )
    .join('');

  return `
  <section class="section education" id="education" aria-labelledby="education-title">
    <div class="container">
      ${sectionHead({
        id: 'education-title',
        index: '05',
        label: 'Education',
        title: 'Academic background.',
        lede: 'Computer applications, start to finish — undergraduate foundations and a master’s focused on applied software engineering.',
      })}

      <div class="edu-grid">
        ${cards}
      </div>

      <ul class="achievement-list reveal">
        ${highlights}
      </ul>
    </div>
  </section>`;
}
