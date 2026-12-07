import { icons } from '../components/icons.js';

export default function footer({ profile }) {
  return `
  <footer class="site-footer">
    <div class="container footer-inner">
      <div class="footer-brand">
        <span class="brand-mark" aria-hidden="true">${profile.initials}</span>
        <div>
          <p class="footer-name">${profile.name}</p>
          <p class="footer-tagline">Java Developer · Spring Boot &amp; Spring AI</p>
        </div>
      </div>

      <nav class="footer-links" aria-label="Footer">
        <a href="${profile.github}" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="${profile.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="mailto:${profile.email}">Email</a>
        <a href="${profile.resume}" download>Resume</a>
      </nav>

      <div class="footer-meta">
        <p>© <span data-year>2026</span> ${profile.name}. Built with HTML, CSS and a little Vite.</p>
        <a class="footer-top" href="#home">Back to top ${icons.arrowUpRight}</a>
      </div>
    </div>
  </footer>`;
}
