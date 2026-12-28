// node tools/body/build.mjs : compiles fit.c into beta/body/kernel.js (four numbers at a time, and one for browsers that can't), and into
// beta/body/kernel-plain.js, the same as plain script, for browsers without WebAssembly. Needs clang, and `npx wasm2js` from binaryen (WASM2JS=path)
import { execFileSync } from 'node:child_process'; import { readFileSync, writeFileSync } from 'node:fs'; import { tmpdir } from 'node:os';
const here = new URL('.', import.meta.url).pathname, to = here + '../../beta/body/', flags = '--target=wasm32 -O3 -ffast-math -fno-finite-math-only -fno-builtin-memset -fno-builtin-memcpy -ffreestanding -nostdlib -Wl,--no-entry -Wl,--strip-all'.split(' ');
const make = (name, extra) => { const out = `${tmpdir()}/fit-${name}.wasm`; execFileSync('clang', [...flags, ...extra, '-o', out, here + 'fit.c'], { stdio: 'inherit' }); return out; };
const four = make('four', ['-msimd128']), one = make('one', []), b = f => readFileSync(f).toString('base64');
writeFileSync(to + 'kernel.js', `// Made by tools/body/build.mjs from tools/body/fit.c: don't edit
const FOUR = '${b(four)}';
const ONE = '${b(one)}';
const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
export async function kernel(plain) {
  if (!plain && typeof WebAssembly === 'object') try { let q = bytes(FOUR); if (!WebAssembly.validate(q)) q = bytes(ONE); return { ...(await WebAssembly.instantiate(q, {})).instance.exports, fast: true }; } catch (e) { console.warn('body kernel', e); }
  return { ...await import('./kernel-plain.js' + new URL(import.meta.url).search), fast: false };
}
`);
const js = execFileSync(process.env.WASM2JS || 'wasm2js', ['-O3', one], { maxBuffer: 1e8 }).toString(); writeFileSync(to + 'kernel-plain.js', '// Made by tools/body/build.mjs from tools/body/fit.c: don\'t edit. Only loaded by browsers without WebAssembly\n' + js);
for (const f of ['kernel.js', 'kernel-plain.js']) console.log(f, Math.round(readFileSync(to + f).length / 1024), 'KB');
