import '../styles/main.css';
import { initNav } from './modules/nav.js';
import { initReveal } from './modules/reveal.js';
import { initTypewriter } from './modules/typewriter.js';
import { initProjectFilters } from './modules/projects.js';

initNav();
initReveal();
initTypewriter();
initProjectFilters();

document.querySelectorAll('[data-year]').forEach((node) => {
  node.textContent = String(new Date().getFullYear());
});
