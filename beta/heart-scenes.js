// V6.67.0 Your Scenes: which Heartbeats there are. It used to be written in the code (three of them); now the three are fixed, and more stand in a list in the app,
// beta/scenes/hearts.json, { next, list: [{ n, like, done }] }, that Sam changes from his phone (the menu in scenes.js, the saving in heart-moves.js).
//   n      its number for good: "Heartbeat 4", folder scenes/heart4 (the first one: scenes/heart). A number is never given twice, so nothing left over on a phone turns up in a new one
//   like   whose ending it has (heart-ending.js): 1, 2, 3, in turn
//   done   all four animations are in the app. Only then it joins the order behind the lock in the games menu, so nobody lands in a half-made one
// A new one is blank and on his phone only, until he taps "Save" in its "Animations". The website is a minute or two behind, so the phone remembers what it added and took out.
import { read, write } from './keep.js?v=61205';
export const FIXED = 3, OWN = [1, 2, 3].map(n => ({ n, like: n, done: true }));
const MINE = 'cmp_hearts_mine', GONE = 'cmp_hearts_gone', LAST = 'cmp_hearts_app';
export const folder = n => n > 1 ? 'heart' + n : 'heart', number = home => +home.slice(5) || 1, title = n => 'Heartbeat' + (n > 1 ? ' ' + n : '');
export function clean(o) {
  const seen = new Set(), list = (Array.isArray(o?.list) ? o.list : []).filter(x => Number.isInteger(x?.n) && x.n > FIXED && !seen.has(x.n) && seen.add(x.n)).map(x => ({ n: x.n, like: [1, 2, 3].includes(x.like) ? x.like : 1, done: !!x.done }));
  return { next: Math.max(Number.isInteger(o?.next) ? o.next : 0, FIXED + 1, ...list.map(x => x.n + 1)), list: [...OWN, ...list] };
}
// what this phone sees: the app's list, without what was just taken out, with what was just added
export const merge = (app, mine, gone) => [...app.list.filter(x => !gone.includes(x.n)), ...mine.filter(m => !gone.includes(m.n) && !app.list.some(x => x.n === m.n))];
export const after = (list, n) => { const i = list.findIndex(x => x.n === n); return (list[i + 1] || list[0]).n; };   // the next one behind the lock, then from the beginning
export const withOne = (o, x) => { const c = clean(o), i = c.list.findIndex(y => y.n === x.n); return i < 0 ? clean({ next: c.next, list: [...c.list, x] }) : clean({ next: c.next, list: c.list.map(y => y.n === x.n ? x : y) }); };
export const without = (o, n) => { const c = clean(o); return { next: c.next, list: c.list.filter(x => x.n <= FIXED || x.n !== n) }; };

const arr = k => { const a = read(k, []); return Array.isArray(a) ? a : []; }, mine = () => arr(MINE), gone = () => arr(GONE);
let app = null, asking = null; const now = () => app ||= clean(read(LAST, null));
export const load = () => asking ||= (async () => {
  try { const r = await fetch(new URL('./scenes/hearts.json', import.meta.url), { cache: 'no-cache' }); if (!r.ok) throw Error(r.status); app = clean(await r.json()); write(LAST, app); const m = mine(), left = m.filter(x => !app.list.some(y => y.n === x.n && y.done === !!x.done)); if (left.length !== m.length) write(MINE, left); } catch { now(); }
  asking = null; return all();
})();
export const all = () => merge(now(), mine(), gone());                                                  // for Sam: also what is only on this phone
export const live = () => merge(now(), mine().filter(x => x.saved), gone()).filter(x => x.done);         // behind the lock: what is in the app, and whole
export const find = n => all().find(x => x.n === n), only = n => mine().some(x => x.n === n && !x.saved) && !now().list.some(x => x.n === n);
export const keep = x => write(MINE, [...mine().filter(y => y.n !== x.n), x]);
export function create() { const n = Math.max(now().next, ...[...all(), ...mine()].map(x => x.n + 1), ...gone().map(x => x + 1)), x = { n, like: (n - 1) % 3 + 1, done: false }; if (!keep(x)) throw Error('full'); return x; }
export const saved = x => { keep({ ...x, saved: true }); };
export const forget = n => { write(GONE, [...new Set([...gone(), n])]); write(MINE, mine().filter(x => x.n !== n)); };
