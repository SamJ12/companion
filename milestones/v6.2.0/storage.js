// Look through to the original settings until a value is changed here.
const prefix = 'companion-beta:', dbName = 'companion-beta';
const native = window.localStorage;
export const settings = new Proxy({
  getItem(key) {
    const value = native.getItem(prefix + key);
    if (value !== null) return JSON.parse(value);
    return native.getItem(prefix + 'reset') ? null : native.getItem(key);
  },
  setItem(key, value) { native.setItem(prefix + key, JSON.stringify(String(value))); },
  removeItem(key) { native.setItem(prefix + key, 'null'); },
  clear() {
    for (const k of Object.keys(native)) if (k.startsWith(prefix)) native.removeItem(k);
    native.setItem(prefix + 'reset', '1');
  }
}, {
  ownKeys() {
    return [...new Set(Object.keys(native).map(k => k.startsWith(prefix) ? k.slice(prefix.length) : k)
      .filter(k => k.startsWith('cmp_')))];
  },
  getOwnPropertyDescriptor() { return { configurable:true, enumerable:true }; }
});

function access(name, mode, action) {
  return new Promise((resolve,reject) => {
    const request = indexedDB.open(name,1);
    request.onupgradeneeded = () => {
      if (name !== dbName) { request.transaction.abort(); return; }
      request.result.createObjectStore('models');
    };
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const db = request.result;
      try {
        const tx = db.transaction('models',mode);
        const result = action(tx.objectStore('models'));
        tx.oncomplete = () => resolve(result?.result);
        tx.onabort = () => reject(tx.error);
      } catch (e) { reject(e); }
      finally { db.close(); }
    };
  });
}
export async function records(mode, fn) {
  if (mode === 'readwrite') return access(dbName, mode, store => fn({
    put: (v,k) => store.put(v,k),
    delete: k => store.put({betaDeleted:true},k)
  }));
  const result = await access(dbName,'readonly',fn);
  if (result?.betaDeleted) return undefined;
  if (result !== undefined || native.getItem(prefix+'reset')) return result;
  return access('companion','readonly',fn).catch(()=>undefined);
}

// Keep existing profiles in place. If Web Storage won't accept a write,
// commit the complete profile in the beta database instead. Once there it
// stays authoritative, even if localStorage later has room again.
export async function openBrainStore() {
  const name = 'cmp_brain', id = 'settings/brain';
  const read = () => access(dbName, 'readonly', store => store.get(id));
  let cached, generation = 0, pending = false, channel;
  try { channel = new BroadcastChannel('companion-beta:brain-updated'); } catch {}
  async function refresh() {
    if (pending) return;
    const ticket = ++generation;
    try {
      const current = await read();
      if (ticket === generation) cached = current;
    } catch { /* Leave the last readable profile intact. */ }
  }
  await refresh();
  return {
    refresh,
    get inDatabase() { return cached !== undefined; },
    onUpdate(fn) { if (channel) channel.onmessage = fn; },
    getItem(key) {
      if (key !== name) throw Error('Unexpected profile key');
      return cached ?? settings.getItem(key);
    },
    async setItem(key, value) {
      if (key !== name) throw Error('Unexpected profile key');
      ++generation;
      pending = true;
      try {
        if (cached === undefined) {
          try {
            settings.setItem(key, value);
            if (settings.getItem(key) === value) return;
          } catch { /* Quota, blocked write or failed readback. */ }
        }
        // access() resolves on transaction completion, not request success.
        await access(dbName, 'readwrite', store => store.put(value, id));
        if (await read() !== value) throw Error('Profile write failed');
        cached = value;
        // Retire only the superseded beta copy. Never touch the main app.
        try { settings.removeItem(key); } catch {}
        try { channel?.postMessage('changed'); } catch {}
      } finally { pending = false; }
    }
  };
}
