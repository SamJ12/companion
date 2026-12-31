// Browse's gatekeeper (Cloudflare Worker). The app talks to this; this talks to the storage (FILES) and the database (DB).
// Anyone may look, download, count one download and give one rating per phone. Uploading needs a name (POST /join); the phone's key is
// the account, with a spare key for a new phone. A maker's first character waits for Sam's yes. Everyone takes down only their own.
//
// Linking a phone: the app makes a secret of its own and sends it with every request. Only its fingerprint is kept here.
// POST /pair gives a short code; writing the maker's id behind that code in the table `devices` links the phone.
const GB = 1024 ** 3, ROOM = 9 * GB, MODEL = 80 * 1024 ** 2, SHOT = 1.5 * 1024 ** 2, SHOTS = 3, MOST = 20, SPACE = 400 * 1024 ** 2, ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';   // Cloudflare gives 10 GB for free: uploads stop at 9
const VAULT = 1.5 * GB, PIECE = 8.1 * 1024 ** 2;   // V6.59.0 backups: the most one person may keep, and the most one piece may weigh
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

// A name is seen by everybody: no invisible letters, and nobody can take a name that looks the same as another one's
const title = x => { const n = word(x, 24).normalize('NFKC').replace(/[\p{C}\p{Zl}\p{Zp}]/gu, '').replace(/\s+/g, ' ').trim(); if (n.length < 2) throw new No(400, 'Two letters at least'); return n; };
const flat = x => x.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
async function nameFree(DB, name) { const f = flat(name); if (!f) throw new No(400, 'Use letters'); const all = await DB.prepare('SELECT name FROM makers').all(); if (all.results.some(m => flat(m.name) === f)) throw new No(409, 'That name is taken'); }
// A Solana address is 32 bytes, written in base 58
export function solana(t) { if (!/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(t)) return false; let n = 0n; for (const c of t) n = n * 58n + BigInt('123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz'.indexOf(c)); let bytes = 0; for (let x = n; x; x >>= 8n) bytes++; return bytes + /^1*/.exec(t)[0].length === 32; }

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
const LIST = `SELECT c.id, c.name, c.about, c.topics, c.adult, c.original_maker, c.model_bytes, c.model_key, c.cover_key, c.downloads, c.rating_sum, c.rating_count, c.created_at, c.profile, c.maker_id, m.name AS maker, m.tip_url, m.wallet, c.status FROM characters c JOIN makers m ON m.id = c.maker_id`;
function row(c, full) {
  const p = JSON.parse(c.profile), shots = (c.cover_key || '').split(',').filter(Boolean);
  const x = { id: c.id, name: c.name, about: c.about, topics: JSON.parse(c.topics), adult: !!c.adult, from: c.original_maker || '', bytes: c.model_bytes, shots, downloads: c.downloads, rating: c.rating_count ? c.rating_sum / c.rating_count : 0, ratings: c.rating_count, at: c.created_at, has: p.has || [], maker: { id: c.maker_id, name: c.maker, tip: c.tip_url || '', wallet: c.wallet || '' }, ...(c.status === 'waiting' ? { waiting: true } : {}) };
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
async function used(env) { return (await env.DB.prepare('SELECT (SELECT coalesce(sum(model_bytes), 0) FROM characters) + (SELECT coalesce(sum(bytes), 0) FROM vault_files) + (SELECT coalesce(sum(bytes), 0) FROM kept) AS n').first()).n; }
async function wipe(env, c) { const all = await env.FILES.list({ prefix: c.id + '/' }); if (all.objects.length) await env.FILES.delete(all.objects.map(o => o.key)); }
// V6.60.0: a backup doesn't hold a model that is in Browse, only its fingerprint. So when a maker takes such a character down, the model moves to
// `kept`: nobody can see or download it, it only comes back to those whose backup has it, and it is deleted when no backup needs it anymore.
// When a dev takes down someone else's character (stolen, not allowed), nothing is kept.
const NEEDED = p => `EXISTS (SELECT 1 FROM vaults WHERE instr(coalesce(keep, ''), ${p}) > 0 OR instr(coalesce(prev_keep, ''), ${p}) > 0)`;
async function modelOf(env, print) { const c = await env.DB.prepare("SELECT id, model_key FROM characters WHERE status = 'online' AND model_sha256 = ?").bind(print).first(); if (c) return `${c.id}/${c.model_key}`; return await env.DB.prepare('SELECT print FROM kept WHERE print = ?').bind(print).first() ? 'kept/' + print : null; }
async function retain(env, c) {
  if (!c.model_sha256 || !(await env.DB.prepare(`SELECT ${NEEDED('?1')} AS y`).bind(c.model_sha256).first()).y) return;
  const o = await env.FILES.get(`${c.id}/${c.model_key}`); if (!o) return; await env.FILES.put('kept/' + c.model_sha256, o.body); await env.DB.prepare('INSERT OR IGNORE INTO kept (print, bytes) VALUES (?, ?)').bind(c.model_sha256, o.size).run();
}
async function forget(env) { const r = await env.DB.prepare(`SELECT print FROM kept WHERE NOT ${NEEDED('kept.print')} LIMIT 20`).all(); for (const { print } of r.results) { await env.FILES.delete('kept/' + print); await env.DB.prepare('DELETE FROM kept WHERE print = ?').bind(print).run(); } }
// An upload that was never finished is cleared away after a day
async function sweep(env) { const old = await env.DB.prepare("SELECT * FROM characters WHERE status = 'draft' AND created_at < unixepoch() - 86400 LIMIT 5").all(); for (const c of old.results) { await wipe(env, c); await env.DB.prepare('DELETE FROM characters WHERE id = ?').bind(c.id).run(); } }
const PART = /^[a-z0-9]{8,64}-\d{1,4}$/, PRINT = /^b[0-9a-f]{64}$/;
async function body(req, most = 60000) { if (+(req.headers.get('content-length') || 0) > most) throw new No(413, 'Too much text'); try { return await req.json(); } catch { throw new No(400, 'Not readable'); } }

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
    const code = [...crypto.getRandomValues(new Uint8Array(8))].map(x => ABC[x % 32]).join('');
    await DB.prepare('INSERT INTO devices (key_hash, code) VALUES (?, ?)').bind(h, code).run(); return json({ code, linked: false });
  }
  // A new maker: a name and nothing else. The phone's key is the account.
  if (is('POST', 'join')) {
    const h = await phone(req), name = title((await body(req)).name); if (await DB.prepare('SELECT 1 FROM devices WHERE key_hash = ? AND maker_id IS NOT NULL').bind(h).first()) throw new No(409, 'This phone already has a name');
    await nameFree(DB, name); if ((await DB.prepare('SELECT count(*) AS n FROM makers WHERE created_at > unixepoch() - 3600').first()).n >= 40) throw new No(429, 'Too many new people right now. Try again in an hour.');
    const id = hex(crypto.getRandomValues(new Uint8Array(6)));
    await DB.batch([DB.prepare('INSERT INTO makers (id, name) VALUES (?, ?)').bind(id, name), DB.prepare("INSERT INTO devices (key_hash, code, maker_id) VALUES (?, '', ?) ON CONFLICT DO UPDATE SET maker_id = excluded.maker_id").bind(h, id)]); return json({ id, name });
  }
  // The spare key: twenty letters, shown once. Only its fingerprint is kept; a new one replaces the old one.
  // V6.59.0: the phone makes the key itself and sends only a proof of it, so nobody here could open the backup. `fresh`: a new backup
  // begins, the old one can't be opened with this key. The way without a proof is for apps from before V6.59.0.
  if (is('POST', 'spare')) {
    const m = await maker(req, env), h = await phone(req), x = await body(req).catch(() => ({})), proof = /^[0-9a-f]{64}$/.exec(x.proof || '')?.[0], v = await DB.prepare('SELECT maker_id FROM vaults WHERE maker_id = ?').bind(m.id).first();
    if (proof) {
      const lock = /^[A-Za-z0-9+/=]{60,120}$/.exec(x.lock || '')?.[0]; if (!lock) throw new No(400, 'Not readable');
      await DB.batch([DB.prepare('UPDATE makers SET spare_hash = ? WHERE id = ?').bind(await sha('spare2:' + proof), m.id),
        DB.prepare(`INSERT INTO vaults (maker_id, lock, phone) VALUES (?1, ?2, ?3) ON CONFLICT DO UPDATE SET lock = excluded.lock, phone = excluded.phone${x.fresh ? ', head = NULL, keep = NULL, prev = NULL, prev_keep = NULL, prev_at = NULL, at = NULL' : ''}`).bind(m.id, lock, h)]); return json({ ok: true });
    }
    if (v) throw new No(409, 'Reload the app first, then try again.');
    const code = [...crypto.getRandomValues(new Uint8Array(20))].map(x => ABC[x % 32]).join(''); await DB.prepare('UPDATE makers SET spare_hash = ? WHERE id = ?').bind(await sha('spare:' + code), m.id).run(); return json({ code });
  }
  if (is('POST', 'recover')) {
    const h = await phone(req), x = await body(req), proof = /^[0-9a-f]{64}$/.exec(x.proof || '')?.[0], code = word(x.code, 60).toUpperCase().replace(/[^A-Z0-9]/g, ''), find = async t => DB.prepare('SELECT id, name FROM makers WHERE spare_hash = ?').bind(await sha(t)).first(), m = proof ? await find('spare2:' + proof) : code.length === 20 && await find('spare:' + code);
    if (!m) throw new No(404, 'That key isn\'t right'); await DB.prepare("INSERT INTO devices (key_hash, code, maker_id) VALUES (?, '', ?) ON CONFLICT DO UPDATE SET maker_id = excluded.maker_id").bind(h, m.id).run(); return json(m);
  }
  // Backups. Everything in here was locked on the phone. Pieces come first; `commit` then says in one step which list (`head`) counts and which
  // pieces belong to it, so an interrupted backup never harms the last good one. The state of an earlier day is kept too (`prev`).
  // One phone at a time writes: after a recovery it is the new one, and the old one can't overwrite it.
  if (a === 'vault') {
    const m = await maker(req, env), h = await phone(req), v = await DB.prepare('SELECT * FROM vaults WHERE maker_id = ?').bind(m.id).first(), at = x => `vault/${m.id}/${x}`;
    if (is('GET', 'vault') && !id) { if (!v) return json({ lock: null }); const f = await DB.prepare('SELECT name, bytes FROM vault_files WHERE maker_id = ?').bind(m.id).all(); return json({ lock: v.lock, head: v.head, prev: v.prev, at: v.at, mine: v.phone === h, files: f.results.map(x => x.name), bytes: f.results.reduce((s, x) => s + x.bytes, 0) }); }
    if (!v) throw new No(404, 'No backup yet');
    if (is('GET', 'vault')) { const p = PRINT.test(id) && (v.keep || '').concat(v.prev_keep || '').includes(id) ? await modelOf(env, id.slice(1)) : PART.test(id) ? at(id) : null, o = p && await env.FILES.get(p); if (!o) throw new No(404, 'Not here anymore'); return new Response(o.body, { headers: { ...CORS, 'content-type': 'application/octet-stream', 'content-length': String(o.size), 'x-content-type-options': 'nosniff', 'cache-control': 'private, no-store' } }); }
    if (is('POST', 'vault') && id === 'claim') { await DB.prepare('UPDATE vaults SET phone = ? WHERE maker_id = ?').bind(h, m.id).run(); return json({ ok: true }); }
    if (v.phone !== h) throw new No(409, 'Another phone keeps the backup now');
    if (is('POST', 'vault') && id === 'have') { const x = await body(req), l = [...new Set(Array.isArray(x.prints) ? x.prints : [])].filter(p => PRINT.test('b' + p)).slice(0, 300), have = []; for (const p of l) if (await modelOf(env, p)) have.push(p); return json({ have }); }
    if (is('PUT', 'vault') && PART.test(id)) {
      const size = +(req.headers.get('content-length') || 0); if (!size || size > PIECE) throw new No(413, 'That piece doesn\'t fit');
      if (await used(env) + size > ROOM) throw new No(507, 'The storage is full'); if (m.role !== 'dev' && (await DB.prepare('SELECT coalesce(sum(bytes), 0) AS n FROM vault_files WHERE maker_id = ?').bind(m.id).first()).n + size > VAULT) throw new No(507, 'Your backup is full');
      const o = await env.FILES.put(at(id), req.body); await DB.prepare('INSERT INTO vault_files (maker_id, name, bytes) VALUES (?, ?, ?) ON CONFLICT DO UPDATE SET bytes = excluded.bytes').bind(m.id, id, o.size).run(); return json({ ok: true });
    }
    if (is('POST', 'vault') && id === 'commit') {
      const x = await body(req, 400000), head = word(x.head, 120), keep = Array.isArray(x.keep) ? x.keep.filter(k => PART.test(k) || PRINT.test(k)) : [], have = new Set((await DB.prepare('SELECT name FROM vault_files WHERE maker_id = ?').bind(m.id).all()).results.map(r => r.name));
      for (const k of keep) if (PRINT.test(k) && !have.has(k) && await modelOf(env, k.slice(1))) have.add(k);
      if (!head || !keep.length || keep.some(k => !have.has(k))) throw new No(409, 'Some of it didn\'t arrive');
      const day = v.head && (!v.prev || v.prev_at < Date.now() / 1000 - 72000), prev = day ? v.head : v.prev, old = day ? v.keep : v.prev_keep, stay = new Set([...keep, ...JSON.parse(old || '[]')]), away = [...have].filter(k => PART.test(k) && !stay.has(k));
      await DB.prepare('UPDATE vaults SET head = ?, keep = ?, prev = ?, prev_keep = ?, prev_at = ?, at = unixepoch() WHERE maker_id = ?').bind(head, JSON.stringify(keep), prev, old, day ? Math.floor(Date.now() / 1000) : v.prev_at, m.id).run();
      for (let i = 0; i < away.length; i += 50) { const some = away.slice(i, i + 50); await env.FILES.delete(some.map(at)); await DB.batch(some.map(k => DB.prepare('DELETE FROM vault_files WHERE maker_id = ? AND name = ?').bind(m.id, k))); }
      await forget(env); return json({ ok: true, gone: away });
    }
    throw new No(404, 'Nothing here');
  }
  if (is('GET', 'me')) {
    const m = await maker(req, env), dev = m.role === 'dev', r = await DB.prepare(LIST + " WHERE c.status IN ('online', 'waiting') AND c.maker_id = ? ORDER BY c.created_at DESC").bind(m.id).all(), out = { id: m.id, name: m.name, tip: m.tip_url || '', wallet: m.wallet || '', spare: !!m.spare_hash, since: m.created_at, dev, characters: r.results.map(c => row(c)) };
    if (!dev) return json({ ...out, most: MOST });
    const w = await DB.prepare(LIST + " WHERE c.status = 'waiting' AND c.maker_id != ? ORDER BY c.created_at LIMIT 50").bind(m.id).all(), p = await DB.prepare("SELECT r.character_id AS id, c.name, count(*) AS n, group_concat(DISTINCT r.why) AS why FROM reports r JOIN characters c ON c.id = r.character_id WHERE c.status = 'online' GROUP BY r.character_id ORDER BY n DESC LIMIT 50").all();
    return json({ ...out, used: await used(env), room: ROOM, waiting: w.results.map(c => row(c)), reports: p.results });
  }
  if (is('PUT', 'me')) {
    const m = await maker(req, env), x = await body(req), name = x.name === undefined ? m.name : title(x.name); let tip = word(x.tip, 200); const wallet = word(x.wallet, 60);
    if (name.toLowerCase() !== m.name.toLowerCase()) await nameFree(DB, name);
    if (tip) { try { const u = new URL(/^https?:/i.test(tip) ? tip : 'https://' + tip); if (u.protocol !== 'https:' || u.username || !u.hostname.includes('.')) throw 0; tip = u.href; } catch { throw new No(400, 'The tip page isn\'t a link'); } }
    if (wallet && !solana(wallet)) throw new No(400, 'That isn\'t a Solana address');
    await DB.prepare('UPDATE makers SET name = ?, tip_url = ?, wallet = ? WHERE id = ?').bind(name, tip || null, wallet || null, m.id).run(); return json({ name, tip, wallet });
  }
  // Somebody's page: only what they put online themselves
  if (is('GET', 'm') && id) {
    const m = await DB.prepare('SELECT * FROM makers WHERE id = ?').bind(id).first(); if (!m) throw new No(404, 'Not here anymore'); const r = await DB.prepare(LIST + " WHERE c.status = 'online' AND c.maker_id = ? ORDER BY c.created_at DESC LIMIT 200").bind(id).all();
    return json({ id: m.id, name: m.name, tip: m.tip_url || '', wallet: m.wallet || '', since: m.created_at, characters: r.results.map(c => row(c)) });
  }
  if (is('POST', 'c') && b === 'report') { const h = await phone(req), why = word((await body(req)).why, 40); await DB.prepare("INSERT OR IGNORE INTO reports (character_id, device, why) SELECT id, ?, ? FROM characters WHERE id = ? AND status = 'online'").bind(h, why, id).run(); return json({ ok: true }); }
  // Sam's yes: she goes online, and this maker's next ones go online by themselves
  if (is('POST', 'c') && b === 'ok') {
    const m = await maker(req, env); if (m.role !== 'dev') throw new No(403, 'Not yours to decide'); const c = await DB.prepare("SELECT * FROM characters WHERE id = ? AND status = 'waiting'").bind(id).first(); if (!c) throw new No(404, 'Not here anymore');
    await free(env, c.maker_id, c, id); await DB.batch([DB.prepare('INSERT OR IGNORE INTO prints (print, maker_id) VALUES (?, ?)').bind(mark(c), c.maker_id), DB.prepare('UPDATE makers SET trusted = 1 WHERE id = ?').bind(c.maker_id), DB.prepare("UPDATE characters SET status = 'online', created_at = unixepoch() WHERE id = ?").bind(id)]); return json({ ok: true });
  }
  if (is('POST', 'c') && b === 'fine') { const m = await maker(req, env); if (m.role !== 'dev') throw new No(403, 'Not yours to decide'); await DB.prepare('DELETE FROM reports WHERE character_id = ?').bind(id).run(); return json({ ok: true }); }

  // Uploading: the words first, then the model, then the pictures, then online
  if (is('POST', 'up') && !id) {
    const m = await maker(req, env), x = await body(req), name = word(x.name, 24), bytes = Math.round(num(x.bytes, 0, 1e12) || 0), ext = /^[a-z0-9]{2,4}$/.exec(x.ext || '')?.[0];
    if (!name) throw new No(400, 'She needs a name'); if (!['vrm', 'glb', 'gltf', 'fbx', 'pmx', 'pmd', 'zip', '7z', 'rar'].includes(ext)) throw new No(400, 'That isn\'t a 3D model');
    if (!bytes || bytes > MODEL) throw new No(413, 'The model is too big. 80 MB is the most.'); if (x.allowed !== true) throw new No(400, 'Confirm that you may share this model');
    const print = /^[0-9a-f]{64}$/.exec(x.print || '')?.[0]; if (!print) throw new No(400, 'Reload the app first, then try again.'); await free(env, m.id, { model_sha256: print, model_bytes: bytes });
    ctx.waitUntil(sweep(env).catch(() => { })); if (await used(env) + bytes > ROOM) throw new No(507, 'Browse is full');
    if (m.role !== 'dev') { const n = await DB.prepare("SELECT count(*) AS n, coalesce(sum(model_bytes), 0) AS b, coalesce(sum(status = 'draft'), 0) AS d FROM characters WHERE maker_id = ?").bind(m.id).first(); if (n.d >= 3) throw new No(429, 'Too many tries. Wait a day.'); if (n.n >= MOST || n.b + bytes > SPACE) throw new No(507, `You can have ${MOST} characters online, 400 MB together. Take one down first.`); }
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
    const m = await maker(req, env), go = m.role === 'dev' || m.trusted; if (c.status !== 'draft') throw new No(409, 'Already online');   // somebody's first character waits for Sam's yes
    if (go) await DB.prepare('INSERT OR IGNORE INTO prints (print, maker_id) VALUES (?, ?)').bind(mark(c), c.maker_id).run();
    await DB.prepare("UPDATE characters SET status = ?, cover_key = ?, created_at = unixepoch(), updated_at = unixepoch() WHERE id = ?").bind(go ? 'online' : 'waiting', shots.join(','), id).run();
    return json(row(await DB.prepare(LIST + ' WHERE c.id = ?').bind(id).first()));
  }
  if (is('DELETE', 'c') && id) { const c = await mine(req, env, id), who = await maker(req, env); if (c.maker_id === who.id && c.status === 'online') await retain(env, c); await DB.prepare("UPDATE characters SET status = 'gone' WHERE id = ?").bind(id).run(); await wipe(env, c); await DB.batch(['ratings', 'got', 'reports'].map(t => DB.prepare(`DELETE FROM ${t} WHERE character_id = ?`).bind(id)).concat(DB.prepare('DELETE FROM characters WHERE id = ?').bind(id))); return json({ ok: true }); }
  if (!a) return json({ browse: 1 });
  throw new No(404, 'Nothing here');
}
export default {
  async fetch(req, env, ctx) {
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
    try { return await route(req, env, ctx); } catch (e) { if (e instanceof No) return json({ error: e.message }, e.status); console.error(e); return json({ error: 'Something went wrong on the server' }, 500); }
  }
};
