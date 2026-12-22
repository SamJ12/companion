// V6.12.5 Kept: one place to save for everything the beta adds around the app (daily tasks, games menu, what you two played,
// the pool table, bubbles). These used to write to the phone's small storage directly. When that was full (about 5 MB) every
// save failed without a word: new daily tasks each time you looked, ticks and scores gone. And the menu read the brain, the
// dance scores and her notes from the original app's copy instead of the beta's.
// Now all of it goes through the app's own settings, which move to the database whatever doesn't fit (storage-room.js).
let store = null;
export function connect(s) { store = s; }        // called once by start.js, before the app starts
export const ready = () => !!store;
const raw = k => { try { return globalThis.localStorage?.getItem(k) ?? null; } catch { return null; } };
export function get(k) { try { return store ? store.getItem(k) : raw(k); } catch { return raw(k); } }
export function set(k, v) { try { if (store) store.setItem(k, v); else localStorage.setItem(k, v); return true; } catch (e) { console.warn('keep', k, e); return false; } }
const parse = (t, d) => { try { return JSON.parse(t) ?? d; } catch { return d; } };
export const read = (k, d) => parse(get(k), d);
export const write = (k, v) => set(k, JSON.stringify(v));
// The pool table can also run as a page of its own, and then only knows the small storage: whichever copy has seen more matches counts.
export function record(k) {
  const a = get(k), b = raw(k); if (a == null || b == null || a === b) return a ?? b;
  const n = t => { const f = parse(t, {}).frames || {}; return (f.you || 0) + (f.her || 0); }; return n(b) > n(a) ? b : a;
}
export function keepRecord(k, v) { try { localStorage.setItem(k, v); } catch { } return set(k, v); }
