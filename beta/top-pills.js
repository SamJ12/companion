// V6.7.17 Tidy Top: the mood pill (top right) fits its words from the first moment the app opens.
// It used to measure itself once, before the fonts and the name pill had settled, and stayed cut off until tapped twice.
// Now it measures again whenever the header, the name pill or its own words change size, and once the fonts are in.
function size() { try { window.__mqSize?.(); } catch { } }
let raf = 0;
const soon = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(size); };
const ro = new ResizeObserver(soon);
const watched = new WeakSet();
function watch() {
  for (const el of document.querySelectorAll('header, #who, #moodq .row'   /* not the pill itself: its size is the result, and measuring it on every frame of its own animation costs smoothness */)) if (!watched.has(el)) { watched.add(el); ro.observe(el); }
}
// the pill rebuilds its words when her mood changes: keep watching the new ones
new MutationObserver(() => { if (document.body?.classList.contains('dance')) return; watch(); soon(); }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
watch();
document.fonts?.ready?.then(soon);
addEventListener('load', soon);
addEventListener('resize', soon);
for (const t of [300, 1000, 2500]) setTimeout(soon, t);
