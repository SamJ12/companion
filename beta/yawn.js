// V6.13.30 The start of her yawn. The app centres the shoulders of every animation on their average. In the yawn her arms are
// up most of the time, so that average is far too high, and in the first moments, arms still down, both shoulders were pushed
// about 20 degrees too low and back: they looked narrow and squeezed. Here they keep their width as long as the arm hangs. And
// as long as they hang, her arms stay loosely at her sides instead of being pushed behind her back; then they go up as before.
const mul = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]], inv = q => [-q[0], -q[1], -q[2], q[3]];
const turn = (q, v) => { const p = mul(mul(q, [...v, 0]), inv(q)); return [p[0], p[1], p[2]]; }, unit = q => { const l = Math.hypot(...q) || 1; return q.map(x => x / l); };
const between = (a, b) => unit([a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0], 1 + a[0] * b[0] + a[1] * b[1] + a[2] * b[2]]);
const ez = v => (v = Math.min(1, Math.max(0, v)), v * v * (3 - 2 * v)), least = (x, min, s) => min + s * Math.log(1 + Math.exp((x - min) / s)), DEG = 180 / Math.PI;
const EASE = .72;   // how much of the pushing back is left out
// a track's value at any time
const at = (tr, t) => { const T = tr.times, V = tr.values; let i = 0; while (i < T.length - 2 && T[i + 1] < t) i++; const u = Math.min(1, Math.max(0, (t - T[i]) / ((T[i + 1] - T[i]) || 1))), a = [0, 1, 2, 3].map(k => V[i * 4 + k]), b = [0, 1, 2, 3].map(k => V[(i + 1) * 4 + k]), s = a.reduce((q, x, k) => q + x * b[k], 0) < 0 ? -1 : 1; return unit(a.map((x, k) => x * (1 - u) + b[k] * s * u)); };

// tracks: as the app has just prepared them. name(bone): the track name of a bone. flip: a VRM 0 character, stored facing the other way
export function calm(tracks, name, flip, behind = 9) {
  const f = q => flip ? [-q[0], q[1], -q[2], q[3]] : q;
  for (const [side, x] of [['left', 1], ['right', -1]]) {
    const S = tracks.find(t => t.name === name(side + 'Shoulder')), U = tracks.find(t => t.name === name(side + 'UpperArm')); if (!S || !U) continue;
    const old = { times: S.times.slice(), values: S.values.slice() }, was = t => f(at(old, t)), arm = Array.from(U.values), armAt = { times: U.times, values: arm };
    const fixed = t => {
      const q = was(t), d = turn(q, [x, 0, 0]), a = turn(mul(q, f(at(armAt, t))), [x, 0, 0]), hang = ez((-a[1] - .15) / .5), up = Math.asin(Math.max(-1, Math.min(1, d[1]))) * DEG, fwd = Math.atan2(d[2], x * d[0]) * DEG;
      const u = (up + (least(up, -4, 1.6) - up) * hang) / DEG, w = (fwd + (least(fwd, -2, 1.6) - fwd) * hang) / DEG; return mul(between(d, [x * Math.cos(u) * Math.cos(w), Math.sin(u), Math.cos(u) * Math.sin(w)]), q);
    };
    const mix = (a, b, w) => { const s = a.reduce((q, v, k) => q + v * b[k], 0) < 0 ? -1 : 1; return unit(a.map((v, k) => v * (1 - w) + b[k] * s * w)); }, first = mul(was(U.times[0]), f(arm.slice(0, 4))), hangs = t => ez((-turn(mul(was(t), f(at(armAt, t))), [x, 0, 0])[1] - .15) / .5);
    for (const b of ['LowerArm', 'Hand']) { const T = tracks.find(t => t.name === name(side + b)); if (!T) continue; const v0 = Array.from(T.values.slice(0, 4)); for (let i = 0; i < T.times.length; i++) mix([0, 1, 2, 3].map(k => T.values[i * 4 + k]), v0, EASE * hangs(T.times[i])).forEach((v, k) => { T.values[i * 4 + k] = v; }); }
    for (let i = 0; i < U.times.length; i++) {
      const t = U.times[i], q = was(t), n = fixed(t); let A = mul(q, f([0, 1, 2, 3].map(k => arm[i * 4 + k]))); A = mix(A, first, EASE * hangs(t)); const a = turn(A, [x, 0, 0]), hang = ez((-a[1] - .15) / .5), back = Math.atan2(-a[2], -a[1]) * DEG, less = (back - (behind - least(behind - back, 0, 2))) * hang / DEG;   // how far behind her, at most about 9 degrees
      A = mul([Math.sin(-less / 2), 0, 0, Math.cos(less / 2)], A); f(unit(mul(inv(n), A))).forEach((v, k) => { U.values[i * 4 + k] = v; });
    }
    for (let i = 0; i < S.times.length; i++) f(unit(fixed(S.times[i]))).forEach((v, k) => { S.values[i * 4 + k] = v; });
  }
}
if (typeof window !== 'undefined') window.__yawn = calm;
