/**
 * Cycles the hero role line. The first role is already in the markup, so the
 * page reads correctly without JavaScript and for reduced-motion visitors.
 */
export function initTypewriter() {
  const el = document.querySelector('[data-typewriter]');
  if (!el) return;

  const roles = (el.dataset.roles || '').split('|').filter(Boolean);
  if (roles.length < 2) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let roleIndex = 0;
  let charIndex = roles[0].length;
  let deleting = false;

  const tick = () => {
    const role = roles[roleIndex];
    charIndex += deleting ? -1 : 1;
    el.textContent = role.slice(0, Math.max(charIndex, 0));

    if (!deleting && charIndex === role.length) {
      deleting = true;
      window.setTimeout(tick, 2200);
      return;
    }

    if (deleting && charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      window.setTimeout(tick, 420);
      return;
    }

    window.setTimeout(tick, deleting ? 32 : 62);
  };

  window.setTimeout(tick, 2600);
}
