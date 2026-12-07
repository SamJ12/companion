export default {
  async fetch(req, env) {
    const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS', 'Access-Control-Allow-Headers': 'authorization,content-type,model', 'Access-Control-Max-Age': '86400' };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    const u = new URL(req.url);

    // /img: background pictures with FLUX.2 [klein] 4B on Workers AI (needs the "AI" binding)
    if (u.pathname === '/img' && req.method === 'POST') {
      try {
        const { prompt, width = 2048, height = 1024, images = [] } = await req.json();
        if (!prompt || prompt.length > 2000) return new Response(JSON.stringify({ error: 'bad prompt' }), { status: 400, headers: { ...cors, 'content-type': 'application/json' } });
        const form = new FormData();
        form.append('prompt', prompt); form.append('width', String(width)); form.append('height', String(height));
        // reference pictures (up to 4, each under 512x512): the model redraws/edits them
        images.slice(0, 4).forEach((b64, i) => {
          const bin = atob(String(b64).replace(/^data:[^,]+,/, '')), u8 = new Uint8Array(bin.length);
          for (let j = 0; j < bin.length; j++) u8[j] = bin.charCodeAt(j);
          form.append('input_image_' + i, new Blob([u8], { type: 'image/png' }), 'ref' + i + '.png');
        });
        const fr = new Response(form);
        const r = await env.AI.run('@cf/black-forest-labs/flux-2-klein-4b', { multipart: { body: fr.body, contentType: fr.headers.get('content-type') } });
        return new Response(JSON.stringify({ image: r.image, edited: images.length > 0 }), { headers: { ...cors, 'content-type': 'application/json' } });
      } catch (e) {
        return new Response(JSON.stringify({ error: String(e.message || e) }), { status: 500, headers: { ...cors, 'content-type': 'application/json' } });
      }
    }

    const h = new Headers();
    for (const k of ['authorization', 'content-type', 'model']) { const v = req.headers.get(k); if (v) h.set(k, v); }
    // /sambanova/... goes to SambaNova, everything else to Fish Audio (as before)
    const target = u.pathname.startsWith('/sambanova/') ? 'https://api.sambanova.ai' + u.pathname.slice(10) : 'https://api.fish.audio' + u.pathname;
    const r = await fetch(target + u.search, { method: req.method, headers: h, body: req.method === 'POST' ? req.body : undefined });
    const out = new Response(r.body, r);
    for (const [k, v] of Object.entries(cors)) out.headers.set(k, v);
    return out;
  },
};
