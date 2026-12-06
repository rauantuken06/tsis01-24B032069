// Mobile menu (FR-04, AC-06), active link and header height.

import { t } from './i18n.js';

export function initNavigation() {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('site-nav');
  if (!header || !toggle || !nav) return;

  const label = toggle.querySelector('[data-i18n]');
  // Same breakpoint as the menu button in styles.css (full navigation ≥ 1200 px).
  const mobile = window.matchMedia('(max-width: 1199px)');

  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';
  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    document.documentElement.classList.toggle('menu-open', open);
    if (label) {
      label.dataset.i18n = open ? 'menu.close' : 'menu.open';
      label.textContent = t(label.dataset.i18n);
    }
  };

  toggle.addEventListener('click', () => setOpen(!isOpen()));
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a') && isOpen()) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });
  if (typeof mobile.addEventListener === 'function') {
    mobile.addEventListener('change', () => setOpen(false));
  }

  // Keep --header-h in sync so anchors are not hidden under the sticky header.
  const setHeaderHeight = () => {
    document.documentElement.style.setProperty('--header-h', `${header.offsetHeight}px`);
  };
  setHeaderHeight();
  if ('ResizeObserver' in window) {
    new ResizeObserver(setHeaderHeight).observe(header);
  } else {
    window.addEventListener('resize', setHeaderHeight);
  }

  // Mark the link of the section that is in view (enhancement only).
  if (!('IntersectionObserver' in window)) return;
  const links = new Map(
    [...nav.querySelectorAll('a[href^="#"]')].map((link) => [link.getAttribute('href').slice(1), link]),
  );
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => link.removeAttribute('aria-current'));
        const active = links.get(entry.target.id);
        if (active) active.setAttribute('aria-current', 'true');
      });
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  document.querySelectorAll('main [data-section]').forEach((section) => observer.observe(section));
}
