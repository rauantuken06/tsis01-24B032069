// Entry point. Each enhancement starts in its own try/catch, so one failing
// module does not break the others. If this module cannot load at all, the
// `no-js` class stays on <html> and the complete English page is shown.

import { initI18n } from './i18n.js';
import { initMotion } from './motion.js';
import { initNavigation } from './navigation.js';
import { initSkillKeyboard } from './skill-keyboard.js';
import { initParticles } from './particles.js';
import { initReveal } from './reveal.js';
import { initProjectCards } from './project-cards.js';
import { initEasterEgg } from './easter-egg.js';

const root = document.documentElement;
root.classList.remove('no-js');
root.classList.add('js');

function safely(name, start) {
  try {
    return start();
  } catch (error) {
    console.error(`[portfolio] ${name} failed to start`, error);
    return null;
  }
}

safely('motion', initMotion);
safely('i18n', initI18n);
safely('navigation', initNavigation);
safely('skill keyboard', initSkillKeyboard);
const particles = safely('particles', initParticles);
safely('reveal', initReveal);
safely('project cards', initProjectCards);
safely('easter egg', () => initEasterEgg(particles));
