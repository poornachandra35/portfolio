export default function header({ profile, navigation }) {
  const links = navigation
    .map(
      (item, index) => `<li>
            <a class="menu-link" href="${item.href}">
              <span class="menu-num" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
              <span class="menu-label">${item.label}</span>
            </a>
          </li>`,
    )
    .join('\n          ');

  return `
  <header class="site-header" id="site-header" data-header>
    <div class="container header-inner">
      <a class="brand" href="#home" aria-label="${profile.name} — back to top">
        <span class="brand-mark" aria-hidden="true">${profile.initials}</span>
        <span class="brand-text">
          <span class="brand-name">${profile.name}</span>
          <span class="brand-role">Java · Spring AI</span>
        </span>
      </a>

      <div class="header-actions">
        <a class="header-cta" href="#contact">Get in touch</a>
        <button
          class="menu-toggle"
          type="button"
          aria-expanded="false"
          aria-controls="site-menu"
          aria-label="Open navigation menu"
          data-nav-toggle
        >
          <span class="menu-toggle-text">Menu</span>
          <span class="menu-toggle-icon" aria-hidden="true">
            <span class="menu-toggle-bar"></span>
            <span class="menu-toggle-bar"></span>
          </span>
        </button>
      </div>

      <nav class="site-menu" id="site-menu" aria-label="Primary" data-nav>
        <p class="menu-eyebrow" id="menu-eyebrow">Navigate</p>
        <ul class="menu-list" aria-labelledby="menu-eyebrow">
          ${links}
        </ul>
        <div class="menu-meta">
          <a class="menu-email" href="mailto:${profile.email}">${profile.email}</a>
          <div class="menu-social">
            <a href="${profile.github}" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="${profile.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>
      </nav>
    </div>
  </header>`;
}
