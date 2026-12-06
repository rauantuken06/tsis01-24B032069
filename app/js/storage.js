// Safe wrapper around localStorage.
// localStorage can be blocked or throw (private mode, disabled storage, full
// quota). In that case values are kept in memory for the current visit only.

const memory = new Map();

function storage() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function getItem(key) {
  try {
    const store = storage();
    const value = store ? store.getItem(key) : null;
    if (value !== null) return value;
  } catch {
    // fall through to the in-memory value
  }
  return memory.has(key) ? memory.get(key) : null;
}

export function setItem(key, value) {
  memory.set(key, value);
  try {
    const store = storage();
    if (!store) return false;
    store.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

export function removeItem(key) {
  memory.delete(key);
  try {
    const store = storage();
    if (store) store.removeItem(key);
  } catch {
    // nothing to clean up
  }
}
