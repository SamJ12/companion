// Browse's gatekeeper (Cloudflare Worker). The app talks to this; this talks to the storage (FILES) and the database (DB).
// Anyone may look, download, count one download and give one rating per phone. Only a phone that is linked to a maker may
// upload or take down, and only that maker's own characters.
//
// Linking a phone: the app makes a secret of its own and sends it with every request. Only its fingerprint is kept here.
// POST /pair gives a short code; writing the maker's id behind that code in the table `devices` links the phone.
const GB = 1024 ** 3, ROOM = 9 * GB, MODEL = 80 * 1024 ** 2, SHOT = 1.5 * 1024 ** 2, SHOTS = 3;   // Cloudflare gives 10 GB for free: uploads stop at 9
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'GET,POST,PUT,DELETE,OPTIONS', 'access-control-allow-headers': 'authorization,content-type', 'access-control-max-age': '86400' };
const json = (x, status = 200, more = {}) => new Response(JSON.stringify(x), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...CORS, ...more } });
class No extends Error { constructor(status, text) { super(text); this.status = status; } }
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
const sha = async t => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)));
const word = (x, n) => typeof x === 'string' ? x.replace(/[\u0000-\u0008\u000b-\u001f]/g, ' ').trim().slice(0, n) : '';
const num = (x, a, b) => typeof x === 'number' && Number.isFinite(x) ? Math.min(b, Math.max(a, x)) : undefined;
const words = (x, n, len) => Array.isArray(x) ? x.slice(0, n).map(t => word(t, len)).filter(Boolean) : [];

// Only these things travel with a character. Anything else in the request is dropped, so a key or a chat can never end up here.
export function clean(p = {}) {
  const out = { tagline: word(p.tagline, 80), persona: word(p.persona, 3000), style: word(p.style, 1500), backstory: word(p.backstory, 6000), hello: words(p.hello, 6, 400), spice: words(p.spice, 4, 40) };
  if (p.voice && typeof p.voice === 'object') { const v = {}; for (const k of ['engine', 'elevenVoice', 'openaiVoice', 'deepgramVoice', 'googleVoice', 'fishVoice']) { const t = word(p.voice[k], 120); if (t) v[k] = t; } for (const k of ['rate', 'pitch']) { const n = num(p.voice[k], 0, 3); if (n !== undefined) v[k] = n; } if (Object.keys(v).length) out.voice = v; }
  if (p.jiggle && typeof p.jiggle === 'object') { const j = {}; for (const [k, v] of Object.entries(p.jiggle).slice(0, 14)) if (/^jig[a-z]{0,8}$/.test(k) && (typeof v === 'boolean' || typeof v === 'number' && Number.isFinite(v) || typeof v === 'string' && /^\w{1,16}$/.test(v))) j[k] = v; if (Object.keys(j).length) out.jiggle = j; }
  if (p.body && typeof p.body === 'object') { const b = {}; for (const [k, v] of Object.entries(p.body).slice(0, 30)) if (/^\w{1,24}$/.test(k) && num(v, -10, 10) !== undefined) b[k] = num(v, -10, 10); if (Object.keys(b).length) out.body = b; }
  if (p.off && typeof p.off === 'object') { const o = {}; for (const [k, v] of Object.entries(p.off).slice(0, 80)) if (v === true && k.length < 120 && k !== '__proto__') o[k] = true; if (Object.keys(o).length) out.off = o; }
  out.has = words(p.has, 8, 40);
  return out;
}

const key = req => { const k = /^Bearer ([\w-]{32,100})$/.exec(req.headers.get('authorization') || '')?.[1]; return k || null; };
async function phone(req) { const k = key(req); if (!k) throw new No(401, 'This phone sent no key'); return sha(k); }
async function maker(req, env) {
  const h = await phone(req), m = await env.DB.prepare('SELECT m.* FROM devices d JOIN makers m ON m.id = d.maker_id WHERE d.key_hash = ?').bind(h).first();
  if (!m) throw new No(403, 'This phone can\'t upload yet'); return m;
}
async function mine(req, env, id) {
  const m = await maker(req, env), c = await env.DB.prepare('SELECT * FROM characters WHERE id = ?').bind(id).first();
  if (!c) throw new No(404, 'Not here anymore'); if (c.maker_id !== m.id && m.role !== 'dev') throw new No(403, 'Not yours'); return c;
}
const LIST = `SELECT c.id, c.name, c.about, c.topics, c.adult, c.original_maker, c.model_bytes, c.model_key, c.cover_key, c.downloads, c.rating_sum, c.rating_count, c.created_at, c.profile, c.maker_id, m.name AS maker, m.tip_url FROM characters c JOIN makers m ON m.id = c.maker_id`;
function row(c, full) {
  const p = JSON.parse(c.profile), shots = (c.cover_key || '').split(',').filter(Boolean);
  const x = { id: c.id, name: c.name, about: c.about, topics: JSON.parse(c.topics), adult: !!c.adult, from: c.original_maker || '', bytes: c.model_bytes, shots, downloads: c.downloads, rating: c.rating_count ? c.rating_sum / c.rating_count : 0, ratings: c.rating_count, at: c.created_at, has: p.has || [], maker: { id: c.maker_id, name: c.maker, tip: c.tip_url || '' } };
  return full ? { ...x, model: c.model_key, profile: p } : x;
}
const picture = b => b[0] === 0xff && b[1] === 0xd8 ? 'image/jpeg' : b[0] === 0x89 && b[1] === 0x50 ? 'image/png' : b[0] === 0x52 && b[1] === 0x49 && b[8] === 0x57 && b[9] === 0x45 ? 'image/webp' : null;
// Whoever puts a model online first owns it in Browse: nobody else can upload that file, not even after it was taken down. Only its
// fingerprint (SHA-256) and the owner are kept for that, in `prints`; the model itself is deleted. The owner may put it back, but it is
// online only once. Models from before V6.51.2 have no fingerprint: there the exact size stands for it.
const mark = c => c.model_sha256 || 'size:' + c.model_bytes;
async function free(env, m, c, not = '') {
  const own = await env.DB.prepare('SELECT p.maker_id, k.name FROM prints p JOIN makers k ON k.id = p.maker_id WHERE p.print IN (?1, ?2) AND p.maker_id != ?3').bind(mark(c), 'size:' + c.model_bytes, m).first();
  if (own) throw new No(409, `This model belongs to ${own.name} in Browse.`);
  const on = await env.DB.prepare("SELECT name FROM characters WHERE status = 'online' AND id != ?1 AND (model_sha256 = ?2 OR (model_sha256 IS NULL AND model_bytes = ?3))").bind(not, c.model_sha256, c.model_bytes).first();
  if (on) throw new No(409, `This model is already in Browse, as ${on.name}.`);
}
async function used(env) { return (await env.DB.prepare('SELECT coalesce(sum(model_bytes), 0) AS n FROM characters').first()).n; }
async function wipe(env, c) { const all = await env.FILES.list({ prefix: c.id + '/' }); if (all.objects.length) await env.FILES.delete(all.objects.map(o => o.key)); }
// An upload that was never finished is cleared away after a day
async function sweep(env) { const old = await env.DB.prepare("SELECT * FROM characters WHERE status = 'draft' AND created_at < unixepoch() - 86400 LIMIT 5").all(); for (const c of old.results) { await wipe(env, c); await env.DB.prepare('DELETE FROM characters WHERE id = ?').bind(c.id).run(); } }
async function body(req) { if (+(req.headers.get('content-length') || 0) > 60000) throw new No(413, 'Too much text'); try { return await req.json(); } catch { throw new No(400, 'Not readable'); } }

async function route(req, env, ctx) {
  const url = new URL(req.url), [a = '', id = '', b = '', n = ''] = url.pathname.split('/').filter(Boolean), is = (m, x) => req.method === m && a === x, DB = env.DB;

  if (is('GET', 'list')) { const r = await DB.prepare(LIST + " WHERE c.status = 'online' ORDER BY c.created_at DESC LIMIT 500").all(); return json(r.results.map(c => row(c)), 200, { 'cache-control': 'public, max-age=10' }); }
  if (is('GET', 'c') && id && !b) { const c = await DB.prepare(LIST + " WHERE c.status = 'online' AND c.id = ?").bind(id).first(); if (!c) throw new No(404, 'Not here anymore'); return json(row(c, true)); }
  if (is('GET', 'f') && id && b) {
    const o = await env.FILES.get(`${id}/${b}`); if (!o) throw new No(404, 'Not here anymore');
    const type = /^shot/.test(b) ? o.httpMetadata?.contentType || 'image/webp' : 'application/octet-stream';
    return new Response(o.body, { headers: { ...CORS, 'content-type': type, 'content-length': String(o.size), 'x-content-type-options': 'nosniff', 'content-security-policy': "default-src 'none'; sandbox", 'cache-control': /^shot/.test(b) ? 'public, max-age=604800, immutable' : 'private, no-store' } });
  }
  if (is('POST', 'c') && b === 'got') {   // one per phone
    const h = await phone(req), r = await DB.prepare("INSERT OR IGNORE INTO got SELECT id, ? FROM characters WHERE id = ? AND status = 'online'").bind(h, id).run();
    if (r.meta.changes) await DB.prepare('UPDATE characters SET downloads = downloads + 1 WHERE id = ?').bind(id).run(); return json({ ok: true });
  }
  if (is('POST', 'c') && b === 'rate') {   // one per phone, and only after downloading; a new one replaces the old one
    const h = await phone(req), s = Math.round((await body(req)).stars); if (!(s >= 1 && s <= 5)) throw new No(400, 'One to five stars');
    if (!await DB.prepare('SELECT 1 FROM got WHERE character_id = ? AND device = ?').bind(id, h).first()) throw new No(403, 'Download first, then rate');
    await DB.batch([DB.prepare('INSERT INTO ratings (character_id, rater_id, stars) VALUES (?, ?, ?) ON CONFLICT DO UPDATE SET stars = excluded.stars').bind(id, h, s),
      DB.prepare('UPDATE characters SET rating_sum = (SELECT sum(stars) FROM ratings WHERE character_id = ?1), rating_count = (SELECT count(*) FROM ratings WHERE character_id = ?1) WHERE id = ?1').bind(id)]);
    const c = await DB.prepare('SELECT rating_sum, rating_count FROM characters WHERE id = ?').bind(id).first(); return json({ rating: c.rating_sum / c.rating_count, ratings: c.rating_count });
  }

  if (is('POST', 'pair')) {
    const h = await phone(req), old = await DB.prepare('SELECT code, maker_id FROM devices WHERE key_hash = ?').bind(h).first(); if (old) return json({ code: old.code, linked: !!old.maker_id });
    if ((await DB.prepare('SELECT count(*) AS n FROM devices WHERE maker_id IS NULL').first()).n >= 200) await DB.prepare('DELETE FROM devices WHERE maker_id IS NULL AND created_at < unixepoch() - 3600').run();
    const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', code = [...crypto.getRandomValues(new Uint8Array(8))].map(x => abc[x % 32]).join('');
    await DB.prepare('INSERT INTO devices (key_hash, code) VALUES (?, ?)').bind(h, code).run(); return json({ code, linked: false });
  }
  if (is('GET', 'me')) { const m = await maker(req, env), r = await DB.prepare(LIST + " WHERE c.status = 'online' AND c.maker_id = ? ORDER BY c.created_at DESC").bind(m.id).all(); return json({ id: m.id, name: m.name, tip: m.tip_url || '', used: await used(env), room: ROOM, characters: r.results.map(c => row(c)) }); }
  if (is('PUT', 'me')) {
    const m = await maker(req, env), x = await body(req), name = word(x.name, 24) || m.name; let tip = word(x.tip, 200);
    if (tip) { try { const u = new URL(/^https?:/i.test(tip) ? tip : 'https://' + tip); if (u.protocol !== 'https:' || u.username || !u.hostname.includes('.')) throw 0; tip = u.href; } catch { throw new No(400, 'That isn\'t a link'); } }
    await DB.prepare('UPDATE makers SET name = ?, tip_url = ? WHERE id = ?').bind(name, tip || null, m.id).run(); return json({ name, tip });
  }

  // Uploading: the words first, then the model, then the pictures, then online
  if (is('POST', 'up') && !id) {
    const m = await maker(req, env), x = await body(req), name = word(x.name, 24), bytes = Math.round(num(x.bytes, 0, 1e12) || 0), ext = /^[a-z0-9]{2,4}$/.exec(x.ext || '')?.[0];
    if (!name) throw new No(400, 'She needs a name'); if (!['vrm', 'glb', 'gltf', 'fbx', 'pmx', 'pmd', 'zip', '7z', 'rar'].includes(ext)) throw new No(400, 'That isn\'t a 3D model');
    if (!bytes || bytes > MODEL) throw new No(413, 'The model is too big. 80 MB is the most.'); if (x.allowed !== true) throw new No(400, 'Confirm that you may share this model');
    const print = /^[0-9a-f]{64}$/.exec(x.print || '')?.[0]; if (!print) throw new No(400, 'Reload the app first, then try again.'); await free(env, m.id, { model_sha256: print, model_bytes: bytes });
    ctx.waitUntil(sweep(env).catch(() => { })); if (await used(env) + bytes > ROOM) throw new No(507, 'Browse is full');
    const cid = hex(crypto.getRandomValues(new Uint8Array(8)));
    await DB.prepare('INSERT INTO characters (id, maker_id, name, about, profile, topics, adult, original_maker, model_key, model_bytes, model_sha256) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)').bind(cid, m.id, name, word(x.about, 160), JSON.stringify(clean(x.profile)), JSON.stringify(words(x.topics, 5, 20)), x.adult === true ? 1 : 0, word(x.from, 160), 'model.' + ext, bytes, print).run();
    return json({ id: cid });
  }
  if (is('PUT', 'up') && id && (b === 'model' || b === 'shot')) {
    const c = await mine(req, env, id), size = +(req.headers.get('content-length') || 0); if (c.status !== 'draft') throw new No(409, 'Already online');
    if (b === 'model') { if (size !== c.model_bytes) throw new No(400, 'The model didn\'t arrive complete'); let o; try { o = await env.FILES.put(`${id}/${c.model_key}`, req.body, { sha256: c.model_sha256, httpMetadata: { contentType: 'application/octet-stream' } }); } catch (e) { console.error(e); throw new No(400, 'The model didn\'t arrive complete'); } if (o.size !== c.model_bytes) throw new No(400, 'The model didn\'t arrive complete'); return json({ ok: true }); }
    const i = +n; if (!(i >= 0 && i < SHOTS) || !size || size > SHOT) throw new No(400, 'That picture doesn\'t fit'); const data = await req.arrayBuffer(), type = picture(new Uint8Array(data)); if (!type || data.byteLength > SHOT) throw new No(400, 'That isn\'t a picture');
    await env.FILES.put(`${id}/shot${i}`, data, { httpMetadata: { contentType: type } }); return json({ ok: true });
  }
  if (is('POST', 'up') && id && b === 'online') {
    const c = await mine(req, env, id), all = (await env.FILES.list({ prefix: id + '/' })).objects.map(o => o.key.slice(id.length + 1)), shots = all.filter(k => /^shot\d$/.test(k)).sort();
    if (!all.includes(c.model_key)) throw new No(409, 'The model is missing'); if (!shots.length) throw new No(409, 'The pictures are missing'); await free(env, c.maker_id, c, id);
    await DB.prepare('INSERT OR IGNORE INTO prints (print, maker_id) VALUES (?, ?)').bind(mark(c), c.maker_id).run();
    await DB.prepare("UPDATE characters SET status = 'online', cover_key = ?, created_at = unixepoch(), updated_at = unixepoch() WHERE id = ?").bind(shots.join(','), id).run();
    return json(row(await DB.prepare(LIST + ' WHERE c.id = ?').bind(id).first()));
  }
  if (is('DELETE', 'c') && id) { const c = await mine(req, env, id); await DB.prepare("UPDATE characters SET status = 'gone' WHERE id = ?").bind(id).run(); await wipe(env, c); await DB.batch(['ratings', 'got'].map(t => DB.prepare(`DELETE FROM ${t} WHERE character_id = ?`).bind(id)).concat(DB.prepare('DELETE FROM characters WHERE id = ?').bind(id))); return json({ ok: true }); }
  if (!a) return json({ browse: 1 });
  throw new No(404, 'Nothing here');
}
export default {
  async fetch(req, env, ctx) {
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
    try { return await route(req, env, ctx); } catch (e) { if (e instanceof No) return json({ error: e.message }, e.status); console.error(e); return json({ error: 'Something went wrong on the server' }, 500); }
  }
};
