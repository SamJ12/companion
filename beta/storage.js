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
