// node tools/tissue/build.mjs : compiles solve.c twice (four pieces at a time, and one for phones that can't) into src/flesh-kernel.js
import { execFileSync } from 'node:child_process'; import { readFileSync, writeFileSync } from 'node:fs'; import { tmpdir } from 'node:os';
const here = new URL('.', import.meta.url).pathname, flags = '--target=wasm32 -O3 -ffast-math -fno-finite-math-only -ffreestanding -nostdlib -Wl,--no-entry -Wl,--strip-all'.split(' ');
const make = (name, extra) => { const out = `${tmpdir()}/${name}.wasm`; execFileSync('clang', [...flags, ...extra, '-o', out, here + 'solve.c'], { stdio: 'inherit' }); return readFileSync(out).toString('base64'); };
const file = here + '../../src/flesh-kernel.js', src = readFileSync(file, 'utf8').replace(/const FOUR = '.*';/, () => `const FOUR = '${make('four', ['-msimd128'])}';`).replace(/const ONE = '.*';/, () => `const ONE = '${make('one', [])}';`);
writeFileSync(file, src); console.log('src/flesh-kernel.js', Math.round(src.length / 1024), 'KB');
