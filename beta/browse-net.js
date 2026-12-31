// V6.51.0 Browse, the line to the server (cloud/browse/worker.js). Kept apart so the address stands in one place.
// Every phone makes a secret of its own; the server only keeps its fingerprint. Uploading works on a phone the server has linked to a maker.
import { read, write } from './keep.js?v=61205';
export const SERVER = 'https://companion-browse.jizakillaface.workers.dev';   // the address of the Worker, without a slash at the end. Empty: Browse says that it isn't switched on yet
export const server = () => (globalThis.__browseServer || SERVER).replace(/\/$/, '');
function secret() {
  let k = read('cmp_browse_key', null);
  if (typeof k !== 'string' || k.length < 32) { k = [...crypto.getRandomValues(new Uint8Array(32))].map(x => x.toString(16).padStart(2, '0')).join(''); write('cmp_browse_key', k); }
  return k;
}
export const bearer = () => 'Bearer ' + secret();
export async function ask(method, path, { data, me = false } = {}) {
  if (!server()) throw Error('Browse isn\'t switched on yet.');
  const h = {}; if (me) h.authorization = 'Bearer ' + secret(); if (data) h['content-type'] = 'application/json';
  let r; try { r = await fetch(server() + path, { method, headers: h, body: data && JSON.stringify(data) }); } catch { throw Error('No connection. Try again in a moment.'); }
  const x = await r.json().catch(() => null); if (!r.ok) throw Object.assign(Error(x?.error || 'That didn\'t work. Try again.'), { status: r.status }); return x;
}
export const file = (c, name) => `${server()}/f/${encodeURIComponent(c.id)}/${encodeURIComponent(name)}`;
export async function download(c, name, bytes, step) {
  let r; try { r = await fetch(file(c, name)); } catch { throw Error('No connection. Try again in a moment.'); } if (!r.ok) throw Error('This character isn\'t online anymore.');
  const all = []; let n = 0; const from = r.body.getReader();
  try { for (;;) { const { done, value } = await from.read(); if (done) break; all.push(value); n += value.length; if (n > bytes) throw 0; step(n / bytes); } } catch { from.cancel().catch(() => { }); throw Error('The download was interrupted. Try again.'); }
  if (n !== bytes) throw Error('The download was interrupted. Try again.'); return new Blob(all, { type: 'application/octet-stream' });
}
export const send = (path, blob, step = () => { }) => new Promise((ok, no) => {   // XMLHttpRequest: fetch can't say how far an upload is
  const x = new XMLHttpRequest(); x.open('PUT', server() + path); x.setRequestHeader('authorization', 'Bearer ' + secret()); x.upload.onprogress = e => e.lengthComputable && step(e.loaded / e.total);
  x.onload = () => { let d = null; try { d = JSON.parse(x.responseText); } catch { } x.status < 300 ? ok(d) : no(Error(d?.error || 'The upload didn\'t work. Try again.')); }; x.onerror = x.onabort = () => no(Error('The upload was interrupted. Try again.')); x.send(blob);
});
