// Lightweight storage wrapper to provide window.storage with set/get/list using localStorage
// This matches the API used in App.js: set(key, value, true), get(key, true), list(prefix, true)

(() => {
  if (typeof window === 'undefined') return;
  if (window.storage) return; // don't overwrite if provided elsewhere

  const safeLocalStorage = (() => {
    try {
      const testKey = '__storage_test__';
      window.localStorage.setItem(testKey, '1');
      window.localStorage.removeItem(testKey);
      return window.localStorage;
    } catch (e) {
      // Fallback in-memory store if localStorage is unavailable
      const memory = new Map();
      return {
        getItem: (k) => (memory.has(k) ? memory.get(k) : null),
        setItem: (k, v) => void memory.set(k, String(v)),
        removeItem: (k) => void memory.delete(k),
        key: (i) => Array.from(memory.keys())[i] ?? null,
        get length() { return memory.size; }
      };
    }
  })();

  const listKeysWithPrefix = (prefix) => {
    const keys = [];
    // Some environments only expose length/key interface
    const length = safeLocalStorage.length;
    for (let i = 0; i < length; i++) {
      const k = safeLocalStorage.key(i);
      if (typeof k === 'string' && k.startsWith(prefix)) {
        keys.push(k);
      }
    }
    return keys;
  };

  window.storage = {
    async set(key, value /* persistent */) {
      safeLocalStorage.setItem(key, value);
      return true;
    },
    async get(key /* persistent */) {
      const value = safeLocalStorage.getItem(key);
      return { value };
    },
    async remove(key /* persistent */) {
      safeLocalStorage.removeItem(key);
      return true;
    },
    async list(prefix = '' /* persistent */) {
      const keys = listKeysWithPrefix(prefix);
      return { keys };
    }
  };
})();


