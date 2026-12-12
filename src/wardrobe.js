// Wardrobe: reads which clothes a model is wearing (from the names of its pieces and materials) so each one can be
// switched off and on. Body, skin, hair, eyes and face are never listed. Underwear and swimwear only for adult characters.
// Characters that aren't marked adult only get outer layers and accessories (jacket, hat, shoes…), never their top,
// bottoms or dress.
const NOT_CLOTHES = /body|skin|head|face|hair|bang|ponytail|braid|eye|brow|lash|teeth|tooth|tongue|mouth|nail|tear|cornea|iris|pupil|sclera|ear(?!ring)|nose|lip|mustache|beard|tail|horn|wing/i;
const UNDER = /bra\b|bra_|bikini|underwear|panties|panty|lingerie|thong|swim|brief|undies|knicker/i;
// [match, label, area, outer?] in display order
const KINDS = [
  [/hat|cap\b|beanie|helmet|hood(?!ie)|crown|tiara|headband|hairband|hairpin|hair_?clip/i, 'Hat', 'Head', true],
  [/glass|sunglass|goggle|spectacle/i, 'Glasses', 'Head', true],
  [/earring|necklace|choker|chain|pendant|bracelet|\bring\b|watch|jewel|piercing/i, 'Jewelry', 'Accessories', true],
  [/scarf|tie\b|necktie|bowtie|ribbon|bow\b/i, 'Scarf / tie', 'Accessories', true],
  [/jacket|coat|blazer|parka|cardigan|hoodie|sweater|jumper|outer|cape|cloak|kimono_?outer/i, 'Jacket', 'Top', true],
  [/glove|mitten/i, 'Gloves', 'Accessories', true],
  [/dress|gown|onepiece|one_piece/i, 'Dress', 'Top', false],
  [/vest|tank|tops?\b|tops_|shirt|blouse|tee\b|t_?shirt|crop|corset|tube|sweat|uniform|cloth_?top|upper/i, 'Top', 'Top', false],
  [/belt|harness/i, 'Belt', 'Accessories', true],
  [/pant|trouser|jean|short|skirt|legging|bottoms?\b|bottoms_|lower/i, 'Bottoms', 'Bottom', false],
  [/sock|stocking|tights|pantyhose|thigh_?high|legwarmer/i, 'Socks / tights', 'Legs', true],
  [/shoe|boot|sneaker|heel|sandal|loafer|footwear|slipper/i, 'Shoes', 'Feet', true],
  [/bag|backpack|purse|pouch|holster/i, 'Bag', 'Accessories', true],
  [/accessor|acce\b|acce_|acc_/i, 'Accessory', 'Accessories', true],
];
// the piece's own name, without what only differs between a left/right pair or an outline copy
const GARM = 'shoe|boot|sneaker|heel|sandal|glove|sock|stocking|earring|bracelet|braceletchain|anklet|ring|piercing|sleeve|strap';
const base = s => tidy(s).toLowerCase()
  .replace(/\(?outline\)?|_?outline/g, ' ')
  .replace(/\b[a-z]*\d[a-z\d]*\b/g, ' ').replace(/\b(fullgeom|geom|geo|lod|low|high|hi|lo|mdl|obj|grp|shape)\b/g, ' ')   // file codes: fr1, ws00, 004…
  .replace(new RegExp('\\b(' + GARM + ')s?(l|r|left|right)\\b', 'g'), '$1')   // shoel / shoer -> shoe
  .replace(/(^|[\s_.-])(l|r|left|right|lft|rgt)(?=$|[\s_.-])/g, ' ').replace(/(left|right)/g, ' ').replace(/\s+/g, ' ').trim();
const tidy = s => s.replace(/^N\d+_\d+_\d+_/i, '').replace(/[_.\-]+/g, ' ').replace(/\b(mat|material|mesh|geo|lod\d*|instance|cloth)\b/gi, '').replace(/\d+$/g, '').replace(/\s+/g, ' ').trim();

export function scanWardrobe(root, adult) {
  const found = new Map();   // key -> piece
  root.traverse(o => {
    if (!o.isMesh) return;
    const mats = [].concat(o.material);
    // one piece can hold several garments as different materials: then each material is its own garment
    const targets = mats.length > 1 ? mats.map((m, i) => ({ name: (m?.name || '') + ' ' + o.name, mesh: o, mat: m })) : [{ name: (o.name || '') + ' ' + (mats[0]?.name || ''), mesh: o, mat: null }];
    // a piece split off a parent (Bikini - Top > Plane012_1) is judged with its parent's name too
    const fam = (o.parent && o.parent !== root && !o.parent.isBone ? ' ' + o.parent.name : '');
    for (const t of targets) {
      const n = t.name + fam; if (!n.trim()) continue;
      // underwear / swimwear: only for characters marked adult (her 18+ switch), like tops and bottoms
      if (UNDER.test(n)) { if (!adult) continue; const own = base(t.mat ? t.mat.name || o.name : o.name) || 'underwear', top = /top|bra/i.test(n), key = 'Under|' + (fam.trim() || own);
        const p = found.get(key) || { key, label: /bikini|swim/i.test(n) ? (top ? 'Bikini top' : /bot|bottom|pant|brief/i.test(n) ? 'Bikini bottom' : 'Swimwear') : (top ? 'Bra' : 'Underwear'), area: 'Underwear', sub: own, targets: [] };
        p.targets.push(t); found.set(key, p); continue; }
      if (/hair|wig|scalp/i.test(n) && !/hair_?(pin|clip|band|tie)|hairpin|hairclip|hairband/i.test(n)) continue;   // hair stays, even a "HairCap"
      let kind = KINDS.find(([r]) => r.test(n));
      if (!kind) { if (!adult || NOT_CLOTHES.test(n) || /^(mesh|object|geometry|default|root)?\s*\d*$/i.test(tidy(n))) continue; kind = [/$^/, 'Other', 'Other', false]; }
      if (kind[1] !== 'Other' && NOT_CLOTHES.test(n) && !kind[0].test(t.mat ? t.mat.name : o.name)) continue;   // "body_shirt": the garment word must be in its own name
      const [, label, area, outer] = kind;
      if (!adult && !outer) continue;
      // one switch per piece: a left/right pair or an outline copy shares one, two different jackets get two
      const own = base(t.mat ? t.mat.name || o.name : o.name) || label.toLowerCase();
      const key = label + '|' + own;
      const p = found.get(key) || { key, label, area, sub: own.replace(/\b\w/g, c => c.toUpperCase()), targets: [] };
      p.targets.push(t); found.set(key, p);
    }
  });
  const list = [...found.values()];
  // same label twice (two jackets…): show their own names too
  const count = {}; for (const p of list) count[p.label] = (count[p.label] || 0) + 1;
  const NICE = { braceletchain: 'Bracelet', bracelet: 'Bracelet', piercing: 'Piercing', earring: 'Earrings', necklace: 'Necklace', choker: 'Choker', chain: 'Chain', watch: 'Watch', ring: 'Ring', shoe: 'Shoes', boot: 'Boots', heel: 'Heels', sneaker: 'Sneakers', sandal: 'Sandals', acce: 'Accessory', accessor: 'Accessory' };
  // the plain name ("Bracelet", "Shoes"); only if two pieces would share it, add their own words to tell them apart
  for (const p of list) { const w = Object.keys(NICE).find(k => p.sub.toLowerCase().replace(/\s/g, '').includes(k)); p.name = p.label === 'Other' ? p.sub : p.area === 'Underwear' ? p.label : (w && NICE[w]) || p.label; }
  const seen = {}; for (const p of list) seen[p.name] = (seen[p.name] || 0) + 1;
  for (const p of list) if (seen[p.name] > 1 && p.label !== 'Other') { const extra = p.sub.toLowerCase().split(' ').filter(x => !p.name.toLowerCase().includes(x) && !x.includes(p.name.toLowerCase().replace(/s$/, ''))).join(' '); if (extra) p.name += ' · ' + extra.replace(/\b\w/g, c => c.toUpperCase()); }
  const order = [...KINDS.map(k => k[1]), 'Bikini top', 'Bra', 'Bikini bottom', 'Underwear', 'Swimwear', 'Other'];
  return list.sort((a, b) => order.indexOf(a.label) - order.indexOf(b.label));
}

export function applyWardrobe(list, off) {
  for (const p of list || []) { const on = !off?.[p.key]; for (const t of p.targets) { if (t.mat) { t.mat.visible = on; if (t.mat.userData?.phys) t.mat.userData.phys.visible = on; if (t.mat.userData?.std) t.mat.userData.std.visible = on; } else t.mesh.visible = on; } }
}
