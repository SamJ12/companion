// V6.29.0 FBX Preview: a movement from an FBX file (Mixamo, Unreal, Blender...) for whoever is on stage. text-motion.js asks for it.
// The file is opened by a worker (beta/fbx/worker.js, built from src/fbxmotion) that exists only while it reads: she keeps moving, nothing
// is loaded before the first file, and the memory of a big one is given back whole. The file itself is not kept, only her movement.
const MB = 1048576, BIGGEST = 250 * MB, PATIENCE = 90e3;
const oops = m => Object.assign(Error(m), { friendly: true });
export async function readFbx(file, id) {   // -> { clip, takes, cut }, or an Error whose message can be shown
  if (!/\.fbx$/i.test(file.name)) throw oops('That is not an FBX file.');
  if (file.size > BIGGEST) throw oops('This file is too big. Export it without the body ("without skin").');
  let bytes; try { bytes = await file.arrayBuffer(); } catch { throw oops('The file could not be opened.'); }
  const w = new Worker(new URL('./fbx/worker.js?v=6290', import.meta.url)); let late;
  try {
    const r = await new Promise((ok, no) => {
      late = setTimeout(() => no(oops('This file takes too long to read.')), PATIENCE);
      w.onmessage = e => ok(e.data); w.onerror = () => no(oops('This file could not be read.')); w.postMessage({ file: bytes, name: id }, [bytes]);
    });
    if (r.error) throw oops(r.error); return r;
  } finally { clearTimeout(late); w.terminate(); }
}
export const titleOf = name => name.replace(/\.fbx$/i, '').replace(/[_\s]+/g, ' ').trim().slice(0, 60) || 'FBX';
