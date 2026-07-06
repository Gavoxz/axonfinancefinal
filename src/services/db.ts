/**
 * Persistence layer — localStorage only.
 *
 * No backend, no IndexedDB, no login. Everything the user enters lives
 * in the browser's localStorage and survives closing the tab/browser.
 * All functions are SSR-safe (no-op on the server).
 */

export function loadKey<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw) as T;
  } catch (e) {
    console.error('[AXONFY] Failed to read', key, e);
    return fallback;
  }
}

export function saveKey<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('[AXONFY] Failed to save', key, e);
  }
}

export function removeKey(key: string): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(key);
  } catch (e) {
    console.error('[AXONFY] Failed to remove', key, e);
  }
}
