export function sectionHead({ index, label, title, lede, id }) {
  return `
      <div class="section-head reveal">
        <p class="section-eyebrow"><span class="section-index">${index}</span>${label}</p>
        <h2 class="section-title" id="${id}">${title}</h2>
        ${lede ? `<p class="section-lede">${lede}</p>` : ''}
      </div>`;
}
