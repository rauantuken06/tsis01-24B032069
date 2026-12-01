// Canvas 2D particle background (AD-02, NFR-01).
// Limits: 1 particle per 18,000 px² of viewport, at most 80 (full tier) or
// 30 (lite tier, about 30 fps). Nothing runs in the static tier. The loop
// pauses while the tab is hidden. devicePixelRatio is capped at 1.5.

import { getTier, onTierChange } from './motion.js';

const AREA_PER_PARTICLE = 18000;
const MAX_PARTICLES = { full: 80, lite: 30, static: 0 };
const LINK_DISTANCE = 110;
const MAX_DPR = 1.5;
const COLORS = ['167, 139, 250', '34, 211, 238'];
const HOOP_MS = 1500;

export function initParticles() {
  const canvas = document.querySelector('.bg-particles');
  const ctx = canvas && canvas.getContext ? canvas.getContext('2d') : null;
  if (!ctx) return null;

  let width = 0;
  let height = 0;
  let particles = [];
  let frameId = 0;
  let frame = 0;
  let running = false;
  let tier = getTier();
  let hoop = null;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const populate = () => {
    const count = Math.min(MAX_PARTICLES[tier] || 0, Math.round((width * height) / AREA_PER_PARTICLE));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: Math.random() * 1.4 + 0.5,
      color: COLORS[Math.random() < 0.6 ? 0 : 1],
      alpha: Math.random() * 0.45 + 0.3,
    }));
  };

  const drawHoop = (now) => {
    const progress = (now - hoop.start) / HOOP_MS;
    if (progress >= 1) {
      hoop = null;
      return;
    }
    for (let i = 0; i < 6; i += 1) {
      const p = Math.max(0, progress - i * 0.025);
      const x = width * (0.1 + 0.8 * p);
      const y = height * (0.8 - 1.6 * p * (1 - p) * 1.1);
      ctx.beginPath();
      ctx.arc(x, y, Math.max(2, 11 - i * 1.6), 0, Math.PI * 2);
      ctx.fillStyle = `rgba(251, 146, 60, ${0.85 - i * 0.14})`;
      ctx.fill();
    }
  };

  const draw = (now) => {
    ctx.clearRect(0, 0, width, height);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < -5) p.x = width + 5;
      if (p.x > width + 5) p.x = -5;
      if (p.y < -5) p.y = height + 5;
      if (p.y > height + 5) p.y = -5;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
      ctx.fill();
    }
    ctx.lineWidth = 0.6;
    for (let i = 0; i < particles.length; i += 1) {
      for (let j = i + 1; j < particles.length; j += 1) {
        const a = particles[i];
        const b = particles[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const distance = Math.hypot(dx, dy);
        if (distance < LINK_DISTANCE) {
          ctx.strokeStyle = `rgba(139, 92, 246, ${(1 - distance / LINK_DISTANCE) * 0.18})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }
    if (hoop) drawHoop(now);
  };

  const loop = (now) => {
    frameId = window.requestAnimationFrame(loop);
    frame += 1;
    if (tier === 'lite' && frame % 2) return; // about 30 fps
    draw(now);
  };

  const start = () => {
    if (running || tier === 'static' || document.hidden) return;
    running = true;
    frameId = window.requestAnimationFrame(loop);
  };

  const stop = () => {
    running = false;
    window.cancelAnimationFrame(frameId);
  };

  const reset = () => {
    stop();
    resize();
    populate();
    ctx.clearRect(0, 0, width, height);
    start();
  };

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(reset, 200);
  });
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  onTierChange((next) => {
    tier = next;
    reset();
  });

  resize();
  populate();
  const later = window.requestIdleCallback || ((callback) => window.setTimeout(callback, 300));
  later(start, { timeout: 1500 });

  return {
    /** Optional Easter egg: one ball arc across the background. */
    hoop() {
      if (tier === 'static' || !running) return false;
      hoop = { start: performance.now() };
      return true;
    },
  };
}
