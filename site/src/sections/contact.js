import { sectionHead } from '../components/section-head.js';
import { icons } from '../components/icons.js';

export default function contact({ profile }) {
  const channels = [
    {
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: 'mail',
      external: false,
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/poornachandra35',
      href: profile.linkedin,
      icon: 'linkedin',
      external: true,
    },
    {
      label: 'GitHub',
      value: 'github.com/poornachandra35',
      href: profile.github,
      icon: 'github',
      external: true,
    },
    {
      label: 'Phone',
      value: profile.phone,
      href: `tel:${profile.phoneHref}`,
      icon: 'phone',
      external: false,
    },
    {
      label: 'Location',
      value: profile.location,
      icon: 'pin',
    },
  ];

  const items = channels
    .map((channel) => {
      const content = `
          <span class="contact-icon" aria-hidden="true">${icons[channel.icon]}</span>
          <span class="contact-text">
            <span class="contact-label">${channel.label}</span>
            <span class="contact-value">${channel.value}</span>
          </span>
          ${channel.href ? icons.arrowUpRight : ''}`;

      return channel.href
        ? `<li class="reveal"><a class="contact-card" href="${channel.href}" ${channel.external ? 'target="_blank" rel="noopener noreferrer"' : ''}>${content}</a></li>`
        : `<li class="reveal"><div class="contact-card contact-card--static">${content}</div></li>`;
    })
    .join('');

  return `
  <section class="section contact" id="contact" aria-labelledby="contact-title">
    <div class="container">
      ${sectionHead({
        id: 'contact-title',
        index: '07',
        label: 'Contact',
        title: 'Let’s connect.',
        lede: 'I am building Java and AI-integrated applications at TCS. If you work on backend engineering, Spring AI or distributed systems, I would be glad to talk.',
      })}

      <div class="contact-grid">
        <div class="contact-cta reveal">
          <p class="contact-kicker">Say hello</p>
          <h3 class="contact-heading">The fastest way to reach me is email.</h3>
          <p class="contact-copy">
            Open to conversations about architecture, AI integration in enterprise Java, or anything that involves
            designing services that hold up under load. I usually reply within a day.
          </p>
          <div class="contact-actions">
            <a class="btn btn--primary" href="mailto:${profile.email}">
              ${icons.mail}
              Send an email
            </a>
            <a class="btn btn--ghost" href="${profile.linkedin}" target="_blank" rel="noopener noreferrer">
              ${icons.linkedin}
              Connect on LinkedIn
            </a>
          </div>
        </div>

        <ul class="contact-list">
          ${items}
        </ul>
      </div>
    </div>
  </section>`;
}
