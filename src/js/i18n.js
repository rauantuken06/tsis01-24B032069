// LanguageController: applies kk / ru / en text, <html lang>, title,
// meta description and aria-pressed on the language buttons (FR-02, FR-03).

import { translations, SUPPORTED_LANGUAGES, DEFAULT_LANGUAGE } from './translations.js';
import { getItem, setItem, removeItem } from './storage.js';

export const STORAGE_KEY = 'portfolio.lang';

let current = DEFAULT_LANGUAGE;
const listeners = new Set();

export function isSupported(lang) {
  return SUPPORTED_LANGUAGES.includes(lang);
}

export function getLanguage() {
  return current;
}

/** Returns the text for `key` in the current language, falling back to English. */
export function t(key, lang = current) {
  const dict = translations[lang] || {};
  if (Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
  if (lang !== DEFAULT_LANGUAGE) console.warn(`[i18n] Missing key "${key}" for "${lang}"`);
  return translations[DEFAULT_LANGUAGE][key] ?? '';
}

export function onLanguageChange(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function applyTexts() {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    el.dataset.i18nAttr.split(';').forEach((pair) => {
      const [attr, key] = pair.split(':').map((part) => part.trim());
      if (attr && key) el.setAttribute(attr, t(key));
    });
  });
}

function applyMetadata() {
  document.documentElement.lang = current;
  document.title = t('meta.title');
  const description = document.querySelector('meta[name="description"]');
  if (description) description.setAttribute('content', t('meta.description'));
}

function applyButtons() {
  document.querySelectorAll('[data-lang]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.lang === current));
  });
}

export function setLanguage(lang, { save = true } = {}) {
  current = isSupported(lang) ? lang : DEFAULT_LANGUAGE;
  applyTexts();
  applyMetadata();
  applyButtons();
  if (save) setItem(STORAGE_KEY, current);
  listeners.forEach((listener) => {
    try {
      listener(current);
    } catch (error) {
      console.error('[i18n] listener failed', error);
    }
  });
}

export function initI18n() {
  document.querySelectorAll('[data-lang]').forEach((button) => {
    button.addEventListener('click', () => setLanguage(button.dataset.lang));
  });

  const saved = getItem(STORAGE_KEY);
  if (saved === null) return;
  if (!isSupported(saved)) {
    removeItem(STORAGE_KEY);
    return;
  }
  if (saved !== DEFAULT_LANGUAGE) setLanguage(saved, { save: false });
}
