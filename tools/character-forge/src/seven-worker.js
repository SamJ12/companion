// 7-Zip in the background: the archive is mounted straight from disk (WORKERFS), never copied into memory whole.
import SevenZip from '7z-wasm';

let sz = null, out = [];
async function get() {
  if (!sz) sz = await SevenZip({ locateFile: f => 'lib/' + f, print: s => out.push(s), printErr: s => out.push(s) });
  return sz;
}
function mount(m, file) {
  try { m.FS.unmount('/in'); } catch { }
  try { m.FS.mkdir('/in'); } catch { }
  m.FS.mount(m.WORKERFS, { files: [file] }, '/in');
  return '/in/' + file.name;
}
function rmrf(m, p) { try { for (const n of m.FS.readdir(p)) { if (n === '.' || n === '..') continue; const q = p + '/' + n; m.FS.isDir(m.FS.stat(q).mode) ? rmrf(m, q) : m.FS.unlink(q); } m.FS.rmdir(p); } catch { } }

onmessage = async ({ data }) => {
  const { id, op, file } = data;
  try {
    const m = await get(), path = mount(m, file);
    if (op === 'list') {
      out = []; m.callMain(['l', '-slt', '-ba', '-bsp0', '-p-', path]);
      const entries = []; let cur = {};
      for (const line of out) {
        const mm = /(Path|Size|Folder|Encrypted) = (.*)$/.exec(line); if (!mm) continue;   // progress text can share a line
        const k = mm[1], val = mm[2];
        if (k === 'Path') { if (cur.name) entries.push(cur); cur = { name: val }; }
        else if (k === 'Size') cur.size = +val || 0;
        else if (k === 'Folder' && val === '+') cur.dir = true;
        else if (k === 'Encrypted' && val === '+') cur.enc = true;
      }
      if (cur.name) entries.push(cur);
      if (!entries.length) throw new Error(/Wrong password|Can not open encrypted|headers are encrypted/i.test(out.join('\n')) ? 'This archive is password-protected. Unpack it first, then drop the model in.' : 'Couldn\'t read this archive (it may be damaged or incomplete).');
      if (entries.some(e => e.enc)) throw new Error('This archive is password-protected. Unpack it first, then drop the model in.');
      postMessage({ id, entries: entries.filter(e => !e.dir && e.size > 0).map(e => ({ name: e.name.replace(/\\/g, '/'), size: e.size })) });
    } else if (op === 'extract') {
      rmrf(m, '/out'); m.FS.mkdir('/out'); out = [];
      postMessage({ id, note: data.names.length + ' files' });
      m.callMain(['x', path, '-o/out', '-y', '-p-', '-bso0', '-bsp0', ...data.names]);
      const files = [], buf = [];
      for (const name of data.names) {
        try { const d = m.FS.readFile('/out/' + name); files.push({ name, data: d }); buf.push(d.buffer); m.FS.unlink('/out/' + name); } catch { }
      }
      rmrf(m, '/out');
      postMessage({ id, files }, buf);
    }
  } catch (e) { postMessage({ id, error: e.message || String(e) }); }
};
