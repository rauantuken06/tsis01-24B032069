// Interactive skill keyboard (FR-06, AC-21).
// Keys are real <button> elements with aria-pressed. Only one key is in the
// Tab order (roving tabindex); arrow keys, Home, End and typing a letter move
// focus. The description panel shows the selected key in the current language.

import { t, onLanguageChange } from './i18n.js';
import { getTier } from './motion.js';

const GROUP_KEYS = {
  lang: 'group.lang',
  data: 'group.data',
  web: 'group.web',
  mobile: 'group.mobile',
  security: 'group.security',
};
const PRESS_MS = 140;

export function initSkillKeyboard() {
  const root = document.querySelector('[data-keyboard]');
  const panel = document.getElementById('key-info');
  if (!root || !panel) return;

  const keys = [...root.querySelectorAll('.key')];
  const list = root.querySelector('.keyboard__keys');
  const stage = root.querySelector('.keyboard__stage');
  const groupEl = panel.querySelector('.key-info__group');
  const titleEl = panel.querySelector('.key-info__title');
  const descEl = panel.querySelector('.key-info__desc');
  let selected = null;

  const render = () => {
    if (!selected) return;
    const group = selected.closest('[data-group]').dataset.group;
    panel.dataset.group = group;
    groupEl.textContent = t(GROUP_KEYS[group]);
    titleEl.textContent = selected.textContent.trim();
    descEl.textContent = t(`key.${selected.dataset.key}`);
  };

  const select = (key) => {
    selected = key;
    keys.forEach((k) => k.setAttribute('aria-pressed', String(k === key)));
    render();
  };

  const makeFocusable = (key) => {
    keys.forEach((k) => {
      k.tabIndex = k === key ? 0 : -1;
    });
  };

  const press = (key) => {
    key.classList.add('is-pressing');
    window.setTimeout(() => key.classList.remove('is-pressing'), PRESS_MS);
  };

  const columns = () => {
    const template = getComputedStyle(list).gridTemplateColumns;
    return template ? template.split(' ').filter(Boolean).length : 1;
  };

  keys.forEach((key) => {
    key.addEventListener('click', () => {
      press(key);
      select(key);
      makeFocusable(key);
    });
    key.addEventListener('focus', () => makeFocusable(key));
  });

  root.addEventListener('keydown', (event) => {
    const index = keys.indexOf(document.activeElement);
    if (index < 0 || event.ctrlKey || event.metaKey || event.altKey) return;

    let next = null;
    switch (event.key) {
      case 'ArrowRight': next = index + 1; break;
      case 'ArrowLeft': next = index - 1; break;
      case 'ArrowDown': next = index + columns(); break;
      case 'ArrowUp': next = index - columns(); break;
      case 'Home': next = 0; break;
      case 'End': next = keys.length - 1; break;
      default:
        if (event.key.length === 1 && /\S/.test(event.key)) {
          const letter = event.key.toLowerCase();
          for (let step = 1; step <= keys.length; step += 1) {
            const candidate = keys[(index + step) % keys.length];
            if (candidate.textContent.trim().toLowerCase().startsWith(letter)) {
              next = keys.indexOf(candidate);
              break;
            }
          }
        }
    }
    if (next === null) return;
    event.preventDefault();
    const target = keys[Math.max(0, Math.min(keys.length - 1, next))];
    makeFocusable(target);
    target.focus();
  });

  // Subtle deck parallax in the full motion tier only.
  if (stage) {
    stage.addEventListener('pointermove', (event) => {
      if (getTier() !== 'full' || event.pointerType !== 'mouse') return;
      const rect = stage.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      stage.style.setProperty('--tilt-x', `${(-y * 6).toFixed(2)}deg`);
      stage.style.setProperty('--tilt-y', `${(x * 8).toFixed(2)}deg`);
    });
    stage.addEventListener('pointerleave', () => {
      stage.style.setProperty('--tilt-x', '0deg');
      stage.style.setProperty('--tilt-y', '0deg');
    });
  }

  onLanguageChange(render);
  makeFocusable(keys[0]);
  select(keys[0]);
}
