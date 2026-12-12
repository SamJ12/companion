// Wardrobe: reads which clothes a model is wearing (from the names of its pieces and materials) so each one can be
// switched off and on. Body, skin, hair, eyes and face are never listed. Underwear and swimwear are never removable.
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
const tidy = s => s.replace(/^N\d+_\d+_\d+_/i, '').replace(/[_.\-]+/g, ' ').replace(/\b(mat|material|mesh|geo|lod\d*|instance|cloth)\b/gi, '').replace(/\d+$/g, '').replace(/\s+/g, ' ').trim();

export function scanWardrobe(root, adult) {
  const found = new Map();   // key -> piece
  root.traverse(o => {
    if (!o.isMesh) return;
    const mats = [].concat(o.material);
    // one piece can hold several garments as different materials: then each material is its own garment
    const targets = mats.length > 1 ? mats.map((m, i) => ({ name: (m?.name || '') + ' ' + o.name, mesh: o, mat: m })) : [{ name: (o.name || '') + ' ' + (mats[0]?.name || ''), mesh: o, mat: null }];
    for (const t of targets) {
      const n = t.name; if (!n.trim() || UNDER.test(n)) continue;
      const kind = KINDS.find(([r]) => r.test(n)); if (!kind) continue;
      if (NOT_CLOTHES.test(n) && !kind[0].test(t.mat ? t.mat.name : o.name)) continue;   // "body_shirt": the garment word must be in its own name
      const [, label, area, outer] = kind;
      if (!adult && !outer) continue;
      // one entry per garment: left/right shoes, outline copies and numbered parts of the same thing merge
      const word = (n.match(kind[0]) || [label])[0].toLowerCase().replace(/[_\s]+/g, '');
      const key = label + '|' + word;
      const p = found.get(key) || { key, label, area, sub: word.charAt(0).toUpperCase() + word.slice(1), targets: [] };
      p.targets.push(t); found.set(key, p);
    }
  });
  const list = [...found.values()];
  // same label twice (two jackets…): show their own names too
  const count = {}; for (const p of list) count[p.label] = (count[p.label] || 0) + 1;
  const NICE = { braceletchain: 'Bracelet', bracelet: 'Bracelet', piercing: 'Piercing', earring: 'Earrings', necklace: 'Necklace', choker: 'Choker', chain: 'Chain', watch: 'Watch', ring: 'Ring', shoe: 'Shoes', boot: 'Boots', heel: 'Heels', sneaker: 'Sneakers', sandal: 'Sandals', acce: 'Accessory', accessor: 'Accessory' };
  for (const p of list) { const nice = NICE[p.sub.toLowerCase()] || Object.entries(NICE).find(([k]) => p.sub.toLowerCase().startsWith(k))?.[1]; p.name = count[p.label] > 1 ? (nice && nice !== p.label ? nice : `${p.label} · ${p.sub}`) : (nice && p.label === 'Jewelry' ? nice : p.label); }
  const order = KINDS.map(k => k[1]);
  return list.sort((a, b) => order.indexOf(a.label) - order.indexOf(b.label));
}

export function applyWardrobe(list, off) {
  for (const p of list || []) { const on = !off?.[p.key]; for (const t of p.targets) { if (t.mat) { t.mat.visible = on; if (t.mat.userData?.phys) t.mat.userData.phys.visible = on; if (t.mat.userData?.std) t.mat.userData.std.visible = on; } else t.mesh.visible = on; } }
}
