import { sectionHead } from '../components/section-head.js';
import { icons } from '../components/icons.js';

export default function certificationsSection({ certifications }) {
  const items = certifications
    .map((cert) => {
      const isPdf = cert.url && cert.url.endsWith('.pdf');
      const verify = cert.url
        ? `<a class="cert-link" href="${cert.url}" ${isPdf ? 'target="_blank" rel="noopener"' : 'target="_blank" rel="noopener noreferrer"'} aria-label="Verify ${cert.name}">Verify${icons.arrowUpRight}</a>`
        : '<span class="cert-link cert-link--muted">On file</span>';

      return `
        <li class="cert-item reveal">
          <span class="cert-date">${cert.date}</span>
          <div class="cert-body">
            <h3 class="cert-name">${cert.name}</h3>
            <p class="cert-issuer">${cert.issuer}</p>
          </div>
          ${verify}
        </li>`;
    })
    .join('');

  return `
  <section class="section certifications" id="certifications" aria-labelledby="certifications-title">
    <div class="container">
      ${sectionHead({
        id: 'certifications-title',
        index: '06',
        label: 'Certifications',
        title: 'Continuous learning, on record.',
        lede: 'Cloud, applied AI and backend engineering credentials — most recent first, with verification links where the issuer provides one.',
      })}
      <ol class="cert-list">
        ${items}
      </ol>
    </div>
  </section>`;
}
