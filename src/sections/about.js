import { sectionHead } from '../components/section-head.js';

export default function about({ profile }) {
  const facts = profile.facts
    .map(
      (fact) => `
          <div class="fact">
            <dt>${fact.label}</dt>
            <dd>${fact.value}</dd>
          </div>`,
    )
    .join('');

  return `
  <section class="section about" id="about" aria-labelledby="about-title">
    <div class="container">
      ${sectionHead({
        id: 'about-title',
        index: '01',
        label: 'About',
        title: 'Backend engineer, currently teaching services to reason.',
        lede: 'A short version: I build the Java layer that applications stand on, and I am wiring language models into that layer properly.',
      })}

      <div class="about-grid">
        <div class="about-copy reveal">
          ${profile.about.map((paragraph) => `<p>${paragraph}</p>`).join('\n          ')}
        </div>

        <aside class="about-aside">
          <figure class="portrait-card reveal">
            <img src="assets/img/portrait.webp" width="860" height="1010" alt="Portrait of Poornachandra S K" loading="lazy" decoding="async" />
            <figcaption>
              <span class="portrait-name">${profile.name}</span>
              <span class="portrait-role">Java Developer · ${profile.companyShort}</span>
            </figcaption>
          </figure>

          <dl class="facts reveal">
            ${facts}
          </dl>
        </aside>
      </div>
    </div>
  </section>`;
}
