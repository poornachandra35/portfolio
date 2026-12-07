/**
 * Compact header navigation.
 *
 * One disclosure button controls a panel that holds every section link. The
 * panel closes on toggle, on outside click, on Escape (returning focus to the
 * button), and after a link is chosen.
 */
export function initNav() {
  const header = document.querySelector('[data-header]');
  const nav = document.querySelector('[data-nav]');
  const toggle = document.querySelector('[data-nav-toggle]');

  if (!header || !nav || !toggle) return;

  const links = [...nav.querySelectorAll('.menu-link')];
  const sections = links
    .map((link) => {
      const id = link.getAttribute('href');
      return id && id.startsWith('#') ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  const isMobile = () => window.matchMedia('(max-width: 760px)').matches;
  const isOpen = () => nav.classList.contains('is-open');

  const setOpen = (open, { restoreFocus = false } = {}) => {
    nav.classList.toggle('is-open', open);
    header.classList.toggle('is-menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    document.body.classList.toggle('nav-open', open && isMobile());
    if (!open && restoreFocus) toggle.focus();
  };

  toggle.addEventListener('click', () => setOpen(!isOpen()));

  links.forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  // Outside click: anything that is neither the panel nor the button closes it.
  document.addEventListener('click', (event) => {
    if (!isOpen()) return;
    if (nav.contains(event.target) || toggle.contains(event.target)) return;
    setOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false, { restoreFocus: true });
    }
  });

  const desktopQuery = window.matchMedia('(min-width: 761px)');
  desktopQuery.addEventListener('change', (event) => {
    if (!event.matches) return;
    document.body.classList.remove('nav-open');
    setOpen(false);
  });

  window.addEventListener('resize', () => {
    document.body.classList.toggle('nav-open', isOpen() && isMobile());
  });

  // Header elevation + scroll spy.
  let frame = 0;
  let currentId = '';

  const update = () => {
    frame = 0;
    header.classList.toggle('is-scrolled', window.scrollY > 8);

    const offset = window.scrollY + header.offsetHeight + 90;
    let current = sections[0];
    for (const section of sections) {
      if (section.offsetTop <= offset) current = section;
    }
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
      current = sections[sections.length - 1];
    }

    const nextId = current ? current.id : '';
    if (nextId === currentId) return;
    currentId = nextId;

    links.forEach((link) => {
      const isActive = link.getAttribute('href') === `#${nextId}`;
      link.classList.toggle('is-active', isActive);
      if (isActive) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  };

  const schedule = () => {
    if (frame) return;
    frame = requestAnimationFrame(update);
  };

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  update();
}
