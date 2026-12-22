// V6.10.12 Never Forget: the phone's small storage (about 5 MB) can be full. Then every save failed without a word: she
// forgot the chat, her memories, and which opening lines she had already said, so a line prepared for "next time" came
// back on every single launch. Now anything that doesn't fit goes to the beta's database, which has far more room,
// and is read back before the app starts. When there is space again it moves back by itself.
const KEY = 'settings/room';
export async function roomy(base, records) {
  const over = new Map(); let timer = 0, writing = Promise.resolve();
  try { const all = await records('readonly', s => s.get(KEY)); if (all && typeof all === 'object') for (const [k, v] of Object.entries(all)) if (typeof v === 'string') over.set(k, v); } catch { }
  const flush = () => { clearTimeout(timer); timer = 0; const all = Object.fromEntries(over); writing = writing.catch(() => { }).then(() => records('readwrite', s => s.put(all, KEY))).catch(e => console.warn('storage room', e)); return writing; };
  const later = () => { if (!timer) timer = setTimeout(flush, 30); };
  addEventListener('pagehide', () => timer && flush()); document.addEventListener('visibilitychange', () => document.hidden && timer && flush());
  const api = {
    getItem: k => over.has(k) ? over.get(k) : base.getItem(k),
    setItem(k, v) {
      v = String(v);
      try { base.setItem(k, v); if (base.getItem(k) !== v) throw Error('not kept'); if (over.delete(k)) later(); }
      catch { if (over.get(k) !== v) { over.set(k, v); later(); } }
    },
    removeItem(k) { if (over.delete(k)) later(); try { base.removeItem(k); } catch { over.set(k, 'null'); later(); } },
    clear() { over.clear(); base.clear(); flush(); }
  };
  return new Proxy(api, {
    ownKeys: () => [...new Set([...Reflect.ownKeys(base), ...[...over.keys()].filter(k => k.startsWith('cmp_'))])],
    getOwnPropertyDescriptor: () => ({ configurable: true, enumerable: true })
  });
}
