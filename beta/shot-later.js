// V6.32.0 Last Chorus: her photo is taken in the middle of a song, in the first fever or at 62% of it. Getting a picture out of the graphics
// chip makes the phone wait for everything it is still drawing, twice in this case. Now the picture stays on the chip (one quick
// copy there) and is developed when the song is over. The same photo.
let film = null;
export function keep(r, small, big, x, y, w, h) {   // the part of the screen, measured from the top left
  try {
    drop(); const gl = r.getContext(), H = r.domElement.height, X = Math.max(0, Math.round(x)), Y = Math.max(0, Math.round(y)), W = Math.min(r.domElement.width - X, Math.round(w)), h2 = Math.min(H - Y, Math.round(h)), tex = gl.createTexture();
    r.state.bindFramebuffer(gl.FRAMEBUFFER, null); r.state.bindTexture(gl.TEXTURE_2D, tex); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.copyTexImage2D(gl.TEXTURE_2D, 0, gl.RGBA, X, H - Y - h2, W, h2, 0); r.state.unbindTexture();
    film = { r, gl, tex, small, big, W, H: h2 }; return true;
  } catch (e) { console.warn('photo', e); film = null; return false; }
}
export function develop() {
  const f = film; if (!f) return; const { r, gl, W, H } = f, fb = gl.createFramebuffer();
  try {
    if (gl.isContextLost()) return; r.state.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, f.tex, 0);
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw Error('no film'); const px = new Uint8Array(W * H * 4); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, px);
    const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), d = x.createImageData(W, H), o = d.data;
    for (let y = 0; y < H; y++) for (let i = (H - 1 - y) * W * 4, j = y * W * 4, e = j + W * 4; j < e; i += 4, j += 4) { const a = px[i + 3], k = a && a < 255 ? 255 / a : 1; o[j] = px[i] * k; o[j + 1] = px[i + 1] * k; o[j + 2] = px[i + 2] * k; o[j + 3] = a; }
    x.putImageData(d, 0, 0); for (const to of [f.small, f.big]) to.getContext('2d').drawImage(c, 0, 0, W, H, 0, 0, to.width, to.height); c.width = c.height = 1;
  } catch (e) { console.warn('photo', e); } finally { r.state.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteFramebuffer(fb); drop(); }
}
export function drop() { if (film) { try { film.gl.deleteTexture(film.tex); } catch { } film = null; } }
