// V6.7.16 Wardrobe Tags: works the same for every model.
// 1. Tags: a piece can say what it is inside the model file (glTF node extras):
//    "wardrobe": { "name": "Dress", "area": "Top", "adult": true, "off": true }
//    Pieces with the same name share one switch. "adult" pieces only show for characters marked 18+.
//    "off" pieces start switched off (until the person changes anything).
// 2. No tags: the usual name-based scan runs. On top of it, two or more body sets that sit in the same place
//    (same body part, same size and position) are found by shape and listed as Body 1, Body 2… (18+ only; extra ones start off).
const BODYISH = /body|skin|torso|head|face|arm|leg|hand|foot|feet|nail/i;
const NEVER = /hair|eye|brow|lash|teeth|tooth|tongue|tong\b|mouth|outline|cornea|iris|pupil|tear/i;

const tagOf = o => o.userData?.wardrobe || (o.parent && !o.parent.isBone && o.parent.userData?.wardrobe) || null;
const nameOf = o => (o.name || '') + ' ' + [].concat(o.material).map(m => m?.name || '').join(' ');

function boxOf(o) {
  const g = o.geometry; if (!g) return null;
  if (!g.boundingBox) g.computeBoundingBox();
  const b = g.boundingBox; return { c: [(b.min.x + b.max.x) / 2, (b.min.y + b.max.y) / 2, (b.min.z + b.max.z) / 2], s: [b.max.x - b.min.x, b.max.y - b.min.y, b.max.z - b.min.z] };
}
function same(a, b) {
  const big = Math.max(...a.s, ...b.s, 1e-6);
  return a.s.every((v, i) => Math.abs(v - b.s[i]) <= 0.04 * big) && a.c.every((v, i) => Math.abs(v - b.c[i]) <= 0.03 * big);
}

export function scan(root, adult, original) {
  const tagged = [], cands = [];
  root.traverse(o => {
    if (!o.isMesh) return;
    const t = tagOf(o);
    if (t && t.name) { tagged.push([o, t]); return; }
    if (o.isSkinnedMesh && BODYISH.test(nameOf(o)) && !NEVER.test(nameOf(o))) cands.push(o);
  });
  const defaults = {}, extra = [];

  // tagged pieces: one switch per name
  const byName = new Map();
  for (const [o, t] of tagged) {
    if (t.adult && !adult) continue;
    const key = 'Tag|' + t.name;
    const p = byName.get(key) || { key, label: t.name, name: t.name, area: t.area || 'Other', sub: t.name, targets: [] };
    p.targets.push({ name: t.name, mesh: o, mat: null }); byName.set(key, p);
    if (t.off) defaults[key] = true;
  }
  extra.push(...byName.values());

  // untagged: body sets stacked in the same place
  const variantOf = new Map();
  if (adult && cands.length > 1) {
    const groups = [];
    // parts of one mesh (one model piece split by material) share their vertices: they are one unit, never variants
    const units = new Map();
    for (const o of cands) { const pos = o.geometry?.attributes?.position; if (!pos) continue; const u = units.get(pos) || { meshes: [] }; u.meshes.push(o); units.set(pos, u); }
    for (const u of units.values()) {
      const o = u.meshes[0], b = boxOf(o); if (!b) continue;
      const kind = (BODYISH.exec(nameOf(o)) || [''])[0].toLowerCase();
      const g = groups.find(g => g.kind === kind && same(g.box, b));
      if (g) g.items.push(u); else groups.push({ kind, box: b, items: [u] });
    }
    for (const g of groups) if (g.items.length > 1) g.items.forEach((u, k) => u.meshes.forEach(o => variantOf.set(o, k + 1)));
    if (variantOf.size) {
      const sets = new Map();
      for (const [o, k] of variantOf) { const key = 'Body|' + k; const p = sets.get(key) || { key, label: 'Body ' + k, name: 'Body ' + k, area: 'Body', sub: 'Body ' + k, targets: [] }; p.targets.push({ name: p.name, mesh: o, mat: null }); sets.set(key, p); if (k > 1) defaults[key] = true; }
      extra.push(...[...sets.values()].sort((a, b) => a.key.localeCompare(b.key)));
    }
  }

  // the usual scan, without the pieces handled here
  const skip = [...tagged.map(([o]) => o), ...variantOf.keys()];
  for (const o of skip) o.isMesh = false;
  let list;
  try { list = original(root, adult); } finally { for (const o of skip) o.isMesh = true; }
  window.__betaWardDefaults = defaults;
  return [...extra, ...list];
}
