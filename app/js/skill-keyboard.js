// Interactive skill keyboard (FR-06, AC-21, AC-24).
// The HTML keys are real <button> elements with aria-pressed and stay the
// single source of truth. Only one key is in the Tab order (roving tabindex);
// arrow keys, Home, End and typing a letter move focus. The description panel
// shows the selected key in the current language.
//
// When WebGL is available, the 3D keyboard (js/keyboard3d/) is loaded lazily
// near the subjects section and mirrors the selection. If it cannot start,
// the HTML keyboard simply stays as it is.

import { t, onLanguageChange } from './i18n.js';
import { getTier, onTierChange } from './motion.js';

const GROUP_KEYS = {
  lang: 'group.lang',
  data: 'group.data',
  web: 'group.web',
  mobile: 'group.mobile',
  security: 'group.security',
};
const PRESS_MS = 140;
const PRELOAD_MARGIN = '800px 0px';

// Cheap start-up check that does not create a WebGL context (creating one is
// expensive on slow devices). The real context is created only when the scene
// starts near the subjects section; if that fails, the HTML keyboard stays.
function webglLikely() {
  return typeof window.WebGL2RenderingContext === 'function';
}

function webglWorks() {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) return false;
    const lose = gl.getExtension('WEBGL_lose_context');
    if (lose) lose.loseContext();
    return true;
  } catch {
    return false;
  }
}

function saveDataOn() {
  return Boolean(navigator.connection && navigator.connection.saveData);
}

export function initSkillKeyboard() {
  const root = document.querySelector('[data-keyboard]');
  const panel = document.getElementById('key-info');
  if (!root || !panel) return;

  const area = root.closest('.keyboard-area');
  const layoutEl = (area && area.closest('.subjects__layout')) || area;
  const keys = [...root.querySelectorAll('.key')];
  const list = root.querySelector('.keyboard__keys');
  const stage = root.querySelector('.keyboard__stage');
  const groupEl = panel.querySelector('.key-info__group');
  const titleEl = panel.querySelector('.key-info__title');
  const descEl = panel.querySelector('.key-info__desc');
  let selected = null;
  let view3d = null;

  const groupOf = (key) => key.closest('[data-group]').dataset.group;

  const render = () => {
    if (!selected) return;
    const group = groupOf(selected);
    panel.dataset.group = group;
    groupEl.textContent = t(GROUP_KEYS[group]);
    titleEl.textContent = selected.textContent.trim();
    descEl.textContent = t(`key.${selected.dataset.key}`);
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

  const select = (key, { animate = false } = {}) => {
    selected = key;
    keys.forEach((k) => k.setAttribute('aria-pressed', String(k === key)));
    render();
    if (view3d) view3d.setSelected(key.dataset.key, { press: animate });
  };

  const activate = (key) => {
    press(key);
    select(key, { animate: true });
    makeFocusable(key);
  };

  const columns = () => {
    const template = getComputedStyle(list).gridTemplateColumns;
    return template && template !== 'none' ? template.split(' ').filter(Boolean).length : 1;
  };

  keys.forEach((key) => {
    key.addEventListener('click', () => activate(key));
    key.addEventListener('focus', () => {
      makeFocusable(key);
      if (view3d) view3d.setHover(key.dataset.key);
    });
    key.addEventListener('blur', () => { if (view3d) view3d.setHover(null); });
    key.addEventListener('pointerenter', () => { if (view3d) view3d.setHover(key.dataset.key); });
    key.addEventListener('pointerleave', () => { if (view3d) view3d.setHover(null); });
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

  // Subtle deck parallax of the HTML keyboard (full motion tier, no WebGL).
  if (stage) {
    stage.addEventListener('pointermove', (event) => {
      if (view3d || getTier() !== 'full' || event.pointerType !== 'mouse') return;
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

  // ---------- Progressive enhancement: WebGL keyboard ----------
  const host = area && area.querySelector('[data-kb3d]');
  if (!host || !webglLikely() || saveDataOn() || typeof IntersectionObserver !== 'function') {
    if (host) host.remove();
    return;
  }

  // Reserve the 3D layout now, so the page does not jump when the scene
  // arrives later. The empty stage shows only its soft background glow.
  host.hidden = false;
  layoutEl.classList.add('has-3d', 'is-loading-3d');

  const fallBack = (reason, error) => {
    if (error) console.warn(`[portfolio] 3D keyboard unavailable (${reason})`, error);
    if (view3d) view3d.destroy();
    view3d = null;
    layoutEl.classList.remove('has-3d', 'is-loading-3d');
    host.remove();
  };

  const start = async () => {
    if (!webglWorks()) {
      fallBack('WebGL 2 is not available');
      return;
    }
    try {
      const { createKeyboard3D } = await import('./keyboard3d/index.js');
      const skills = keys.map((k) => ({ id: k.dataset.key, group: groupOf(k) }));
      view3d = await createKeyboard3D(host.querySelector('.kb3d__stage'), {
        skills,
        getTier,
        onPick: (id) => {
          const key = keys.find((k) => k.dataset.key === id);
          if (key) activate(key);
        },
        onFail: (reason) => fallBack(reason),
      });
      layoutEl.classList.remove('is-loading-3d');
      if (selected) view3d.setSelected(selected.dataset.key);
      onTierChange((tier) => { if (view3d) view3d.setTier(tier); });
    } catch (error) {
      fallBack('load error', error);
    }
  };

  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    observer.disconnect();
    start();
  }, { rootMargin: PRELOAD_MARGIN });
  // Observe the layout grid: .keyboard-area uses display: contents in 3D mode
  // and has no box of its own.
  observer.observe(layoutEl);
}
