import '../styles/main.css';
import { initNav } from './modules/nav.js';
import { initReveal } from './modules/reveal.js';
import { initTypewriter } from './modules/typewriter.js';
import { initProjectFilters } from './modules/projects.js';
import { initBackground } from './modules/background.js';

initNav();
initReveal();
initTypewriter();
initProjectFilters();
initBackground();

document.querySelectorAll('[data-year]').forEach((node) => {
  node.textContent = String(new Date().getFullYear());
});
