// Optional Easter egg (priority Could): type "hoop", or tap the Basketball
// item three times, to send one ball across the background.
// Only the last 4 characters are kept in memory; nothing is stored or sent.

import { getTier } from './motion.js';

const WORD = 'hoop';
const TAP_WINDOW_MS = 800;

export function initEasterEgg(particles) {
  if (!particles) return;
  let buffer = '';

  document.addEventListener('keydown', (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.key.length !== 1) return;
    const target = event.target;
    if (target && target.closest && target.closest('[data-keyboard], input, textarea, select, [contenteditable]')) return;
    buffer = (buffer + event.key.toLowerCase()).slice(-WORD.length);
    if (buffer === WORD && getTier() !== 'static') {
      buffer = '';
      particles.hoop();
    }
  });

  const ball = document.querySelector('[data-egg="hoop"]');
  if (!ball) return;
  let taps = [];
  ball.addEventListener('pointerup', () => {
    const now = performance.now();
    taps = taps.filter((time) => now - time < TAP_WINDOW_MS);
    taps.push(now);
    if (taps.length >= 3 && getTier() !== 'static') {
      taps = [];
      particles.hoop();
    }
  });
}
