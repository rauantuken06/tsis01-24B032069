// Section transitions and timeline animation.
// Content is never hidden: elements only move a little (transform), and the
// hidden-before-reveal state exists only while <html> has `motion-ok`.

import { getTier, onTierChange } from './motion.js';

const FALLBACK_MS = 3000;

export function initReveal() {
  const items = [...document.querySelectorAll('[data-reveal]')];
  const root = document.documentElement;
  const showAll = () => items.forEach((item) => item.classList.add('is-visible'));

  if (!items.length || getTier() === 'static' || !('IntersectionObserver' in window)) {
    showAll();
    return;
  }

  let observed = false;
  const observer = new IntersectionObserver(
    (entries) => {
      observed = true;
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.15 },
  );

  root.classList.add('motion-ok');
  items.forEach((item) => observer.observe(item));

  // Safety net: if the observer never reports, show everything.
  window.setTimeout(() => {
    if (!observed) showAll();
  }, FALLBACK_MS);

  onTierChange((tier) => {
    if (tier !== 'static') return;
    root.classList.remove('motion-ok');
    showAll();
  });
}
