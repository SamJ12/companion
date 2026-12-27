// V6.15.0: every tap in the dancing game restarts a handful of small animations (the combo, the score, "+200" ...). The usual way
// to restart one is to take its class away, ask the browser for a width, and put it back, and that question makes the phone lay
// out the whole page again, five or six times for one tap, more the higher the combo. Here every such animation exists twice under
// two names, and a restart is just the change to the other one. The same movement, without the question.
const CLASSES = ['go', 'pop', 'roll', 'enter', 'hit', 'jolt'], twin = c => c + '-b';
export function again(el, cls) { const s = el.__again || (el.__again = {}), b = s[cls] = !s[cls]; el.classList.remove(b ? cls : twin(cls)); el.classList.add(b ? twin(cls) : cls); }
// "a:1s x, y .3s" with names x and y -> their twins
export const rename = (css, names) => css.replace(/(animation(?:-name)?\s*:\s*)([^;}]+)/g, (_, p, v) => p + v.replace(/[\w-]+/g, w => names.has(w) ? twin(w) : w));
export function install() {
  const names = new Set(), out = [], frames = new Map();
  for (const sheet of document.styleSheets) { let rules; try { rules = sheet.cssRules; } catch { continue; } for (const r of rules) { if (r.type === 7) frames.set(r.name, r); } }
  for (const n of frames.keys()) if (/^r[a-z]+$/.test(n)) names.add(n);
  for (const sheet of document.styleSheets) { let rules; try { rules = sheet.cssRules; } catch { continue; }
    for (const r of rules) { if (r.type !== 1 || !/#rh\b/.test(r.selectorText)) continue; const re = new RegExp(`\\.(${CLASSES.join('|')})(?![\\w-])`, 'g'), count = /\.rhcount\.on(?![\w-])/; if (!re.test(r.selectorText) && !count.test(r.selectorText)) continue;
      const sel = r.selectorText.replace(re, (_, c) => '.' + twin(c)).replace(count, '.rhcount.on-b'); out.push(sel + rename(r.cssText.slice(r.cssText.indexOf('{')), names)); } }
  for (const n of names) out.push(frames.get(n).cssText.replace(n, twin(n)));
  const st = document.createElement('style'); st.textContent = out.join('\n') + `
/* during a song: the closed panels of the app keep their glass and moving lights ready off screen, which nobody sees */
body.songon .sheet:not(.open),body.songon #charveil:not(.on){visibility:hidden}
body.songon .sheet:not(.open) *,body.songon .sheet:not(.open) *::before,body.songon .sheet:not(.open) *::after{animation-play-state:paused!important}
/* V6.32.0: the rest of the app has faded out by now, but its glass still blurred the picture behind it, where nobody sees it */
body.songdeep :is(#veil,#who,#moodq,#wardbtn,#gplay,#gmenu,#field,nav.glass,#mic,#hfhint,#redbtn,#fpbtn){visibility:hidden!important}
body.songdeep :is(#who,#moodq,#wardbtn,#gplay,#gmenu,#field,nav.glass,#mic) *{visibility:hidden!important;animation-play-state:paused!important}`; document.head.append(st);
  // the size of the picture, asked once per change instead of once per frame
  const sizes = new WeakMap(); window.__size = el => { let s = sizes.get(el); if (!s) { sizes.set(el, s = [el.clientWidth || innerWidth, el.clientHeight || innerHeight]); new ResizeObserver(() => { s[0] = el.clientWidth || innerWidth; s[1] = el.clientHeight || innerHeight; }).observe(el); } return s; };
}

// Called when the app has built its screens. The elements themselves are made when their game or tray is first opened.
export function askLess() {
  const ASK = [['body:has(#mptray.on)', 'body.mptray-on', 'mptray', el => document.body.classList.toggle('mptray-on', el.classList.contains('on'))],
    ['body.game:has(#gask.on)', 'body.game.gask-on', 'gask', el => document.body.classList.toggle('gask-on', el.classList.contains('on'))],
    ['#gpick:has(button.on)', '#gpick.picked', 'gpick', el => el.classList.toggle('picked', !!el.querySelector('button.on'))]], open = new Map();
  // Four rules for other screens ask "does the page contain ...?" (:has). With them, one new digit in the score makes the browser look
  // at every button of the app again. The same rules, answered by a class that is set when the answer changes.
  for (const sheet of document.styleSheets) { let rules; try { rules = sheet.cssRules; } catch { continue; }
    for (let i = rules.length - 1; i >= 0; i--) { const r = rules[i]; if (r.type !== 1 || !/:has\(/.test(r.selectorText)) continue; let css = r.cssText; for (const [from, to, id, set] of ASK) if (css.includes(from)) { css = css.replaceAll(from, to); open.set(id, set); }
      if (css !== r.cssText) try { sheet.insertRule(css, i + 1); sheet.deleteRule(i); } catch { } } }
  const watch = (el, set) => { set(el); new MutationObserver(() => set(el)).observe(el, { attributes: true, attributeFilter: ['class'], subtree: el.id === 'gpick', childList: el.id === 'gpick' }); };
  const look = () => { for (const [id, set] of open) { const el = document.getElementById(id); if (el) { open.delete(id); watch(el, set); } } if (!open.size) wait.disconnect(); };
  const wait = new MutationObserver(list => { if (list.some(m => m.addedNodes.length)) look(); }); wait.observe(document.body, { childList: true }); for (const box of document.body.children) if (/^(DIV|MAIN|FOOTER|SECTION|NAV)$/.test(box.tagName)) wait.observe(box, { childList: true }); look();
}
