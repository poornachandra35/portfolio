/**
 * Ambient "intelligent network" background.
 *
 * A canvas draws slowly drifting nodes, thin connection lines and the odd
 * light travelling along an edge — the AI/network motif. The grid and the soft
 * ambient light are CSS layers, so only the network costs frames. Node counts
 * and link distances step down on tablet and mobile; the loop pauses when the
 * tab is hidden and draws a single static frame for reduced-motion visitors.
 */
export function initBackground() {
  const canvas = document.querySelector('[data-bg-canvas]');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  const GLYPHS = ['{ }', '< />', '01', 'AI', '( )', '//'];

  let width = 0;
  let height = 0;
  let nodes = [];
  let pulses = [];
  let glyphs = [];
  let config = {};
  let frame = 0;
  let last = 0;

  const readConfig = () => {
    const w = window.innerWidth;
    if (w >= 1200) return { nodes: 46, glyphs: 6, pulses: 5, link: 158, speed: 0.15, radius: 2.4 };
    if (w >= 768) return { nodes: 28, glyphs: 4, pulses: 3, link: 134, speed: 0.13, radius: 2.1 };
    return { nodes: 15, glyphs: 3, pulses: 2, link: 112, speed: 0.1, radius: 1.8 };
  };

  const random = (min, max) => min + Math.random() * (max - min);

  const makeNode = () => ({
    x: random(0, width),
    y: random(0, height),
    vx: random(-config.speed, config.speed),
    vy: random(-config.speed, config.speed),
    r: random(1.1, config.radius),
    cyan: Math.random() < 0.22,
  });

  const makePulse = () => {
    if (nodes.length < 2) return null;
    return {
      from: Math.floor(Math.random() * nodes.length),
      to: Math.floor(Math.random() * nodes.length),
      t: Math.random(),
      speed: random(0.0035, 0.0085),
    };
  };

  const setup = () => {
    width = window.innerWidth;
    height = window.innerHeight;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    config = readConfig();
    nodes = Array.from({ length: config.nodes }, makeNode);

    pulses = [];
    for (let i = 0; i < config.pulses; i += 1) {
      const pulse = makePulse();
      if (pulse) pulses.push(pulse);
    }

    glyphs = Array.from({ length: config.glyphs }, () => ({
      text: GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
      x: random(40, Math.max(width - 60, 60)),
      y: random(60, Math.max(height - 60, 120)),
      size: random(11, 16),
      speed: random(0.02, 0.06),
      drift: random(0, Math.PI * 2),
      alpha: random(0.05, 0.085),
    }));
  };

  const moveNodes = (dt) => {
    for (const node of nodes) {
      node.x += node.vx * dt;
      node.y += node.vy * dt;
      if (node.x < -20) node.x = width + 20;
      if (node.x > width + 20) node.x = -20;
      if (node.y < -20) node.y = height + 20;
      if (node.y > height + 20) node.y = -20;
    }
  };

  const drawLinks = () => {
    const max = config.link;
    for (let i = 0; i < nodes.length; i += 1) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j += 1) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const distance = Math.hypot(dx, dy);
        if (distance > max) continue;
        const strength = 1 - distance / max;
        ctx.strokeStyle = `rgba(29, 78, 216, ${(strength * 0.16).toFixed(3)})`;
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }
  };

  const drawPulses = (dt) => {
    for (const pulse of pulses) {
      const a = nodes[pulse.from];
      const b = nodes[pulse.to];
      if (!a || !b) continue;

      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      if (distance > config.link * 1.15) {
        const next = makePulse();
        if (next) Object.assign(pulse, next);
        continue;
      }

      pulse.t += pulse.speed * dt;
      if (pulse.t > 1) {
        const next = makePulse();
        if (next) Object.assign(pulse, next);
        continue;
      }

      const x = a.x + (b.x - a.x) * pulse.t;
      const y = a.y + (b.y - a.y) * pulse.t;

      ctx.fillStyle = 'rgba(8, 145, 178, 0.55)';
      ctx.beginPath();
      ctx.arc(x, y, 1.9, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(8, 145, 178, 0.12)';
      ctx.beginPath();
      ctx.arc(x, y, 5.2, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const drawNodes = () => {
    for (const node of nodes) {
      ctx.fillStyle = node.cyan ? 'rgba(8, 145, 178, 0.38)' : 'rgba(29, 78, 216, 0.34)';
      ctx.beginPath();
      ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const drawGlyphs = () => {
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    for (const glyph of glyphs) {
      ctx.font = `${glyph.size}px 'JetBrains Mono', ui-monospace, monospace`;
      ctx.fillStyle = `rgba(29, 78, 216, ${glyph.alpha})`;
      ctx.fillText(glyph.text, glyph.x, glyph.y);
    }
  };

  const collect = () => {
    ctx.clearRect(0, 0, width, height);
    drawLinks();
    drawNodes();
    drawGlyphs();
  };

  const tick = (time) => {
    frame = requestAnimationFrame(tick);
    if (!last) last = time;
    const elapsed = time - last;
    if (elapsed < 33) return; // ~30fps is plenty for this drift
    last = time;

    const dt = Math.min(elapsed / 16.67, 3);
    moveNodes(dt);
    for (const glyph of glyphs) {
      glyph.drift += 0.0016 * dt;
      glyph.y -= glyph.speed * dt;
      if (glyph.y < -20) glyph.y = height + 20;
    }

    ctx.clearRect(0, 0, width, height);
    drawLinks();
    drawPulses(dt);
    drawNodes();
    drawGlyphs();
  };

  const start = () => {
    if (frame) return;
    last = 0;
    frame = requestAnimationFrame(tick);
  };

  const stop = () => {
    if (!frame) return;
    cancelAnimationFrame(frame);
    frame = 0;
  };

  const render = () => {
    if (motionQuery.matches) {
      stop();
      setup();
      drawGlyphs();
      drawLinks();
      drawNodes();
      return;
    }
    start();
  };

  setup();
  render();

  document.addEventListener('visibilitychange', () => {
    if (motionQuery.matches) return;
    if (document.hidden) stop();
    else start();
  });

  motionQuery.addEventListener('change', render);

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      const wasRunning = Boolean(frame);
      stop();
      setup();
      if (motionQuery.matches) render();
      else if (wasRunning) start();
      else render();
    }, 180);
  });
}
