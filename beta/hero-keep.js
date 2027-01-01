// V6.8.9 Profile Pictures: her big profile picture is kept, in full quality, until a newer one replaces it.
//
// The profile picture is rendered from her 3D model (a new pose each day). It used to be saved only in the
// phone's browser storage, which is often full: the save failed without a word, the next launch had nothing,
// and you saw the small Cast thumbnail instead. Now every picture is also kept in the beta's own database
// (which has room) and loaded back at startup, so the last high-quality picture always shows. A new one
// replaces it only once it has been made. And the day's picture is made quietly in the background soon after
// she's on screen, so opening her profile never waits for it.
const DB = 'companion-beta', STORE = 'models', PREFIX = 'hero/';
const mem = () => window.__betaMem || (window.__betaMem = new Map());
const pending = new Map();
// The beta's own database (made by storage.js; this only reads and writes its 'models' store)
function db(mode, act) {
  return new Promise((resolve, reject) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => { if (!r.result.objectStoreNames.contains(STORE)) r.result.createObjectStore(STORE); };
    r.onerror = () => reject(r.error);
    r.onsuccess = () => {
      const d = r.result;
      try { const tx = d.transaction(STORE, mode), out = act(tx.objectStore(STORE)); tx.oncomplete = () => { d.close(); resolve(out?.result); }; tx.onabort = tx.onerror = () => { d.close(); reject(tx.error); }; }
      catch (e) { d.close(); reject(e); }
    };
  });
}
const day = t => { if (t?.blob) return t.day || ''; try { return JSON.parse(t).day || ''; } catch { return ''; } };

// Startup: bring back every saved picture (memory wins over a full or stale browser storage)
export const ready = (async () => {
  try {
    const range = IDBKeyRange.bound(PREFIX, PREFIX + '\uffff');
    let keys = [], vals = [];
    await db('readonly', s => { const k = s.getAllKeys(range), v = s.getAll(range); k.onsuccess = () => { keys = k.result; }; v.onsuccess = () => { vals = v.result; }; });
    const m = mem();
    keys.forEach((key, i) => {
      const k = String(key).slice(PREFIX.length), t = vals[i];
      if (/^c(over|dare|feel)[1-3]_/.test(k)) { db('readwrite', s => s.delete(key)).catch(() => { }); return; }   // V6.19.0: pictures of V6.18, without her glow
      if (typeof t !== 'string' && !t?.blob) return;   // V6.23.0: the relationship page's pictures are files
      const now = m.get(k);
      if (!now || day(t) > day(now)) m.set(k, t);   // keep whichever is newer
    });
  } catch (e) { console.warn('profile pictures not loaded', e); }
})();

// The engine calls this whenever a new picture is stored (text: JSON {day, img}). An older one never replaces a newer one.
function keep(k, text) {
  clearTimeout(pending.get(k));
  pending.set(k, setTimeout(async () => {
    pending.delete(k);
    try {
      let saved = null; await db('readonly', s => { const g = s.get(PREFIX + k); g.onsuccess = () => { saved = g.result; }; });
      if (saved && day(saved) > day(text)) return;
      await db('readwrite', s => s.put(text, PREFIX + k));
    } catch (e) { console.warn('profile picture not kept', e); }
  }, 300));
}

// Make today's picture in the background, once per character per day, when she's on screen and nothing is going on
const tries = new Map();
const today = () => new Date().toISOString().slice(0, 10);   // the engine's day key
const hasToday = id => { try { const t = mem().get('hero5_' + id); return !!t && JSON.parse(t).day === today() && !!JSON.parse(t).img; } catch { return false; } };
function quietly() {
  try {
    const a = window.__av, id = window.__betaChar?.(), P = window.__profile, shot = window.__heroShot;
    if (P) {   // V6.22.0: her daily pictures are taken while the relationship page covers her (profile.js). V6.63.1: only her very first one, or the first
      // of a new model, is taken here, once, as soon as she stands there and isn't busy
      if (!a?.vrm || !id || P.has(id) || !a.loadedAt || Date.now() - a.loadedAt < 1500 || !(a.texOK || a.texFail > 0) || document.querySelector('#loading:not(.done)')) return;   // the loading screen is still melting into her
      const n = tries.get(id) || 0, busy = () => document.hidden || a.talkTarget || a.talking > .05 || a.performing || a.orbit?.drag || document.body.matches('.jstudio-on,.dance,.dancepick,.game,.karaoke,.kara-on,.poolgo');
      if (n >= 4 || !P.ready || P.shooting || busy()) return;   // not quite there yet: that is waiting, not a failed try
      let cut = false;   // she starts to talk or you start a song: no try lost, it comes again
      P.shoot('cover', { full: false, still: () => { if (busy()) cut = true; return !cut; } }).then(ok => { if (!ok && !cut) tries.set(id, n + 1); }); return;
    }
    if (!a?.vrm || !id || !shot) return;
    const due = hasToday(id) ? null : 'hero'; if (!due) return;
    const tk = id + due + today(), n = tries.get(tk) || 0; if (n >= 5) return;
    if (document.hidden || a.paused || a.talkTarget || a.performing || document.body.matches('.jstudio-on,.paged,.dance,.dancepick,.game,.karaoke,.kara-on,.poolgo')) return;
    if (!a.loadedAt) { a.loadedAt = Date.now(); return; }
    if (Date.now() - a.loadedAt < 8000) return;            // let her settle in first
    tries.set(tk, n + 1);
    shot(id);                     // makes and keeps it only if today's isn't there yet
  } catch { }
}
// V6.63.3: her first picture, while the loading still covers her. Called from the engine (start.js) once she stands there dressed, before she says
// hello. It never holds her up for long: after LONG she comes out anyway, and quietly() above takes it later
const LONG = 15000, booting = () => !!document.querySelector('#loading:not(.done)'), wait = ms => new Promise(r => setTimeout(r, ms)); let veiled = false;
const cover = id => { if (!booting() && !window.__av?.onStage && !document.querySelector('#charveil.on') && window.__profile && !window.__profile.has(id)) { veiled = true; window.__castDoor.veil(id, true); } };
const uncover = () => { if (veiled) { veiled = false; setTimeout(() => { if (!veiled) document.querySelector('#charveil')?.classList.remove('on'); }, 150); } };
async function firstPicture(id) {
  const P = window.__profile;
  try {
    await ready; if (!P || P.has(id)) return; cover(id); const end = Date.now() + LONG, still = () => Date.now() < end && window.__betaChar?.() === id;
    await wait(120); while (still() && (!P.ready || P.shooting)) await wait(120);   // her clothes are on and her numbers are in
    await Promise.race([P.shoot('cover', { full: false, still }), wait(Math.max(0, end - Date.now()))]);
  } catch (e) { console.warn('first picture', e); } finally { uncover(); }
}
if (typeof window !== 'undefined') {
  window.__firstPicture = Object.assign(firstPicture, { cover, uncover });
  window.__heroKeep = keep;
  let lastVrm = null;
  setInterval(() => { const a = window.__av; if (a && a.vrm !== lastVrm) { lastVrm = a.vrm; a.loadedAt = Date.now(); } quietly(); }, 2000);
}
