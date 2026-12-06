// Motion tier detection: full / lite / static (design: "Motion tiers").
// The tier is written to <html> as motion-full, motion-lite or motion-static.

const listeners = new Set();
let tier = 'static';
let queries = null;

function createQueries() {
  if (typeof window.matchMedia !== 'function') return null;
  return {
    reduce: window.matchMedia('(prefers-reduced-motion: reduce)'),
    finePointer: window.matchMedia('(hover: hover) and (pointer: fine)'),
    wide: window.matchMedia('(min-width: 769px)'),
  };
}

function computeTier() {
  if (!queries) return 'static';
  if (queries.reduce.matches) return 'static';
  const saveData = Boolean(navigator.connection && navigator.connection.saveData);
  if (queries.finePointer.matches && queries.wide.matches && !saveData) return 'full';
  return 'lite';
}

function apply() {
  const next = computeTier();
  const root = document.documentElement;
  root.classList.remove('motion-full', 'motion-lite', 'motion-static');
  root.classList.add(`motion-${next}`);
  if (next === tier) return;
  tier = next;
  listeners.forEach((listener) => {
    try {
      listener(tier);
    } catch (error) {
      console.error('[motion] listener failed', error);
    }
  });
}

export function initMotion() {
  queries = createQueries();
  tier = computeTier();
  apply();
  if (queries) {
    Object.values(queries).forEach((query) => {
      if (typeof query.addEventListener === 'function') query.addEventListener('change', apply);
    });
  }
  return tier;
}

export function getTier() {
  return tier;
}

export function onTierChange(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
