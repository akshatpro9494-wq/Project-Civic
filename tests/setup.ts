import '@testing-library/jest-dom/vitest';
import { beforeEach } from 'vitest';

function createMemoryStorage(): Storage {
  let store: Record<string, string> = {};
  return {
    get length() {
      return Object.keys(store).length;
    },
    clear() {
      store = {};
    },
    getItem(key: string) {
      return Object.prototype.hasOwnProperty.call(store, key) ? store[key] : null;
    },
    key(index: number) {
      return Object.keys(store)[index] ?? null;
    },
    removeItem(key: string) {
      delete store[key];
    },
    setItem(key: string, value: string) {
      store[key] = String(value);
    },
  };
}

if (typeof window !== 'undefined' && typeof window.localStorage?.clear !== 'function') {
  Object.defineProperty(window, 'localStorage', {
    value: createMemoryStorage(),
    configurable: true,
    writable: true,
  });
}

beforeEach(() => {
  window.localStorage?.clear();
  document.documentElement.removeAttribute('data-theme');
  document.documentElement.removeAttribute('data-material-quality');
  document.documentElement.removeAttribute('data-reduced-motion');
  document.documentElement.removeAttribute('data-reduced-transparency');
});
