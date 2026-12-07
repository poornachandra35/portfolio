import { icons } from '../components/icons.js';

export default function header({ profile, navigation }) {
  const links = navigation
    .map((item) => `<li><a class="nav-link" href="${item.href}">${item.label}</a></li>`)
    .join('\n          ');

  return `
  <header class="site-header" id="site-header" data-header>
    <div class="container header-inner">
      <a class="brand" href="#home" aria-label="${profile.name} — back to top">
        <span class="brand-mark" aria-hidden="true">${profile.initials}</span>
        <span class="brand-name">Poornachandra<span class="brand-dot">.</span></span>
      </a>

      <nav class="primary-nav" id="primary-nav" aria-label="Primary" data-nav>
        <ul class="nav-list">
          ${links}
        </ul>
        <div class="nav-footer">
          <a class="nav-footer-link" href="mailto:${profile.email}">${profile.email}</a>
          <div class="nav-footer-social">
            <a href="${profile.github}" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="${profile.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>
      </nav>

      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" aria-label="Open navigation menu" data-nav-toggle>
        <span class="nav-toggle-bar"></span>
        <span class="nav-toggle-bar"></span>
      </button>
    </div>
  </header>`;
}
