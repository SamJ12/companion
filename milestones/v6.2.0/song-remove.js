// V5.6.7 · Elastic song removal (V5.6.8: liner-notes confirm) (Dance Floor picker, your own songs only)
//
// Pull a cover up: it follows your finger on a rubber band (the harder you pull, the less it gives), the room dims,
// and a pill at the bottom says "Keep pulling". Pull high enough and it locks with a little pop: "Release to remove".
//   · Let go early: it flies back into its slot on a real spring, carrying the speed of your flick.
//   · Let go when locked: the cover floats up and holds; a sheet rises from the bottom: Keep / Remove.
//       Keep   → the sheet drops, the cover springs back into place.
//       Remove → the cover flips over, shrinks and fades away; the shelf closes the gap.
//
// The engine's closure is passed in (ctx), so nothing here reaches into minified names.

const reduced = () => matchMedia?.('(prefers-reduced-motion: reduce)')?.matches === true;

// a damped spring for several numbers at once, finishing when they're all at rest
function spring(state, target, { k = 380, c = 32, onFrame, v = {} }) {
  return new Promise(res => {
    const keys = Object.keys(target), vel = Object.fromEntries(keys.map(key => [key, v[key] || 0]));
    if (reduced()) { Object.assign(state, target); onFrame(state); return res(); }
    let last = performance.now(), id = 0;
    const tok = state._spring = (state._spring || 0) + 1;   // a newer spring on the same thing takes over
    const tick = now => {
      if (state._spring !== tok) return res();
      const dt = Math.min(0.032, (now - last) / 1000); last = now;
      let moving = false;
      for (let s = 0; s < 4; s++) {   // small steps: stable at any frame rate
        const h = dt / 4;
        for (const key of keys) { const a = -k * (state[key] - target[key]) - c * vel[key]; vel[key] += a * h; state[key] += vel[key] * h; }
      }
      for (const key of keys) if (Math.abs(state[key] - target[key]) > 0.01 * (key === 'y' ? 50 : 1) || Math.abs(vel[key]) > (key === 'y' ? 4 : 0.02)) moving = true;
      onFrame(state);
      if (moving) id = requestAnimationFrame(tick); else { Object.assign(state, target); onFrame(state); res(); }
    };
    id = requestAnimationFrame(tick);
  });
}

export function create(ctx) {
  const P = () => ctx.n().pick;
  let S = null;            // the current lift: { song, el, rect, cover, y, s, tilt, armed, phase }
  let sheet, hint, busy = false;

  const freeze = () => { const x = ctx.x(); x.drag = true; x.vel = 0; x.target = x.pos; };
  const thaw = () => { const x = ctx.x(); x.drag = false; x.vel = 0; x.target = Math.max(0, Math.min(x.n - 1, Math.round(x.pos))); ctx.place(); };
  const shade = () => P().querySelector('.rh-swipe-shade');

  // how far you have to pull: really high (about a third of the screen)
  const armAt = () => Math.max(190, innerHeight * 0.3);
  // rubber band: follows 1:1 at first, then gives less and less (the iOS formula)
  const band = raw => { const d = innerHeight * 0.5; return d * (1 - 1 / (raw * 0.55 / d + 1)); };

  function ui() {
    if (sheet?.isConnected) return;
    const p = P();
    hint = document.createElement('div'); hint.className = 'rhx-hint'; hint.setAttribute('aria-hidden', 'true');
    hint.innerHTML = '<i><svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V5h6v2M6.5 7l1 12h9l1-12"/></svg></i><span></span>';
    sheet = document.createElement('section'); sheet.className = 'rhx-sheet'; sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-modal', 'true'); sheet.setAttribute('aria-labelledby', 'rhx-t');
    sheet.innerHTML = '<p class="rhx-cap">Your music · Remove</p><i class="rhx-rule"></i><h2 id="rhx-t">Take it off the shelf?</h2>' +
      '<p class="rhx-sub"><span class="rhx-name"></span> and its high scores. The file on your phone stays.</p>' +
      '<div class="rhx-btns"><button type="button" class="rhx-keep">Keep it</button><button type="button" class="rhx-rm">Remove</button></div><p class="rhx-err" role="status"></p>';
    p.append(hint, sheet);
    sheet.querySelector('.rhx-keep').addEventListener('click', () => keep());
    sheet.querySelector('.rhx-rm').addEventListener('click', () => remove());
    shade().addEventListener('click', () => { if (S?.phase === 'ask') keep(); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && S?.phase === 'ask') keep(); });
  }

  // a copy of the cover floats above the shelf; the real one hides until it's put back
  function lift(song, el) {
    if (!el?.isConnected) return false;
    ui();
    const rect = el.getBoundingClientRect(); if (!rect.width) return false;
    const cover = P().querySelector('.rh-drag-cover');
    cover.replaceChildren();
    const art = el.querySelector('.art');
    if (art) { const a = art.cloneNode(true), c0 = art.querySelector('canvas'), c1 = a.querySelector('canvas'); if (c0 && c1) { c1.width = c0.width; c1.height = c0.height; c1.getContext('2d').drawImage(c0, 0, 0); } cover.append(a); }
    const back = document.createElement('div'); back.className = 'rhx-back'; cover.append(back);   // what you see when it flips
    Object.assign(cover.style, { left: rect.left + 'px', top: rect.top + 'px', width: rect.width + 'px', height: rect.height + 'px' });
    cover.hidden = false; cover.classList.remove('rhx-armed');
    el.classList.add('swipe-origin');
    S = { song, el, rect, cover, y: 0, s: 1, tilt: 0, rot: 0, op: 1, dim: 0, armed: false, phase: 'drag', samples: [] };
    freeze(); paint();
    return true;
  }

  function paint() {
    if (!S) return;
    const { cover } = S;
    cover.style.transform = `perspective(900px) translate3d(0,${-S.y}px,0) rotateZ(${S.tilt}deg) rotateY(${S.rot}deg) scale(${S.s})`;
    cover.style.opacity = S.op;
    const sh = shade(); sh.style.transition = 'none'; sh.style.opacity = S.dim;
    P().style.setProperty('--rhx-fade', Math.max(0, 1 - S.dim / 0.5).toFixed(3));
  }

  function setHint(text, on, armed) {
    hint.querySelector('span').textContent = text;
    hint.classList.toggle('on', on); hint.classList.toggle('armed', armed);
  }

  // ---- while you pull
  function drag(g, dx, dy) {
    if (!S && !lift(g.song, g.el)) return;
    if (S.phase !== 'drag') return;
    const now = performance.now(), raw = Math.max(0, -dy);
    S.samples.push([now, raw]); while (S.samples.length > 6 || (S.samples.length > 2 && now - S.samples[0][0] > 120)) S.samples.shift();
    const p = Math.min(1, raw / armAt());
    S.y = band(raw) + Math.min(0, -dy) * 0.12;   // pulling down a little only nudges it
    S.s = 1 + 0.07 * p;
    S.tilt = Math.max(-6, Math.min(6, dx * 0.035));
    S.dim = 0.82 * Math.pow(p, 0.8);
    const armed = raw >= armAt();
    if (armed !== S.armed) {
      S.armed = armed; S.cover.classList.toggle('rhx-armed', armed);
      if (armed) { try { navigator.vibrate?.(9); } catch { } S.cover.animate?.([{ scale: '1' }, { scale: '1.06' }, { scale: '1' }], { duration: 320, easing: 'cubic-bezier(.3,1.6,.5,1)', composite: 'add' }); }
    }
    setHint(armed ? 'Release to remove' : 'Keep pulling to remove', p > 0.18, armed);
    paint();
  }

  // ---- you let go
  function release(g, up) {
    if (!S || S.phase !== 'drag') { if (!S) thaw(); return; }
    const sm = S.samples, v = sm.length > 1 ? (sm.at(-1)[1] - sm[0][1]) / Math.max(0.016, (sm.at(-1)[0] - sm[0][0]) / 1000) : 0;   // px/s upward
    setHint(S.armed ? 'Release to remove' : '', false, S.armed);
    if (up && S.armed) ask(); else back(v * 0.6);
  }

  // back into its slot: fast at first, easing in, a tiny settle
  async function back(v = 0) {
    if (!S) return thaw();
    const me = S; me.phase = 'back';
    sheet.classList.remove('on');
    await spring(me, { y: 0, s: 1, tilt: 0, dim: 0 }, { k: 300, c: 27, v: { y: v }, onFrame: paint });
    if (S === me) done();
  }

  function done() {
    if (!S) return;
    S.el.classList.remove('swipe-origin');
    const c = S.cover; c.hidden = true; c.removeAttribute('style'); c.replaceChildren(); c.classList.remove('rhx-armed', 'rhx-gone');
    P().style.removeProperty('--rhx-fade');
    const sh = shade(); sh.style.removeProperty('opacity'); sh.style.removeProperty('transition'); sh.classList.remove('rhx-catch');
    S = null; thaw();
  }

  // ---- locked: the cover floats up and holds, the sheet rises
  async function ask(song) {
    if (!S) {   // from the Remove button under the info: lift the selected cover first
      const el = ctx.coverEl(song); if (!song || !lift(song, el)) return;
    }
    const me = S; me.phase = 'ask';
    sheet.querySelector('.rhx-name').textContent = '“' + (me.song.title || 'This song') + '”';
    sheet.querySelector('.rhx-err').textContent = '';
    shade().classList.add('rhx-catch');
    requestAnimationFrame(() => sheet.classList.add('on'));
    const hold = Math.max(me.y, me.rect.top + me.rect.height / 2 - innerHeight * 0.3);
    setTimeout(() => { try { sheet.querySelector('.rhx-keep').focus({ preventScroll: true }); } catch { } }, 350);
    await spring(me, { y: hold, s: 1.1, tilt: 0, dim: 0.86 }, { k: 260, c: 24, onFrame: paint });
  }

  function keep() {
    if (!S || S.phase !== 'ask' || busy) return;
    sheet.classList.remove('on'); S.cover.classList.remove('rhx-armed');
    back(0);
  }

  // ---- gone: flip, shrink, fade; then the shelf closes the gap
  async function remove() {
    if (!S || S.phase !== 'ask' || busy) return;
    const me = S, song = me.song; busy = true;
    const btns = sheet.querySelectorAll('button'); btns.forEach(b => b.disabled = true);
    try {
      await ctx.erase(song);
    } catch (e) {
      console.warn('Song removal', e); sheet.querySelector('.rhx-err').textContent = 'Could not remove this song. Try again.';
      btns.forEach(b => b.disabled = false); busy = false; return;
    }
    me.phase = 'gone';
    sheet.classList.remove('on'); me.cover.classList.remove('rhx-armed');
    me._spring = (me._spring || 0) + 1;   // stop any spring still running
    const t0 = performance.now(), y0 = me.y, d = reduced() ? 1 : 620;
    await new Promise(res => {
      const step = now => {
        const t = Math.min(1, (now - t0) / d), e = 1 - Math.pow(1 - t, 3), e2 = t * t;
        me.rot = 180 * e;                      // a full flip over
        me.s = 1.1 * (1 - 0.82 * e2);          // shrinks as it turns away
        me.y = y0 + 26 * Math.sin(Math.PI * t);   // a little hop
        me.op = t < 0.55 ? 1 : 1 - (t - 0.55) / 0.45;
        me.dim = 0.86 * (1 - e);
        paint(); t < 1 ? requestAnimationFrame(step) : res();
      };
      requestAnimationFrame(step);
    });
    ctx.rebuild();
    btns.forEach(b => b.disabled = false); busy = false;
    if (S === me) done();
  }

  return {
    busy: () => !!S || busy,
    drag, release, ask,
    cancel(now) { if (!S) return; if (now) { S.cover.getAnimations?.().forEach(a => a.cancel()); sheet?.classList.remove('on'); done(); } else keep(); },
  };
}
