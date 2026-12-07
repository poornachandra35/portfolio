/**
 * Client-side project filtering. Cards stay in the document (they are part of
 * the static markup); only their visibility changes.
 */
export function initProjectFilters() {
  const buttons = [...document.querySelectorAll('.filter-btn')];
  const cards = [...document.querySelectorAll('[data-categories]')];
  const empty = document.querySelector('[data-projects-empty]');
  if (!buttons.length || !cards.length) return;

  const apply = (filter) => {
    let visible = 0;

    cards.forEach((card) => {
      const categories = (card.dataset.categories || '').split(/\s+/);
      const matches = filter === 'all' || categories.includes(filter);
      card.hidden = !matches;
      if (matches) visible += 1;
    });

    buttons.forEach((button) => {
      const isActive = button.dataset.filter === filter;
      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });

    if (empty) empty.hidden = visible > 0;
  };

  buttons.forEach((button) => {
    button.addEventListener('click', () => apply(button.dataset.filter || 'all'));
  });

  apply('all');
}
