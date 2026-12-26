// node tools/shoulder-lab/build.mjs athlete.glb out.html
import { build } from 'esbuild'; import fs from 'fs';
const [, , glb, out] = process.argv, r = await build({ entryPoints: ['tools/shoulder-lab/lab.js'], bundle: true, minify: true, format: 'iife', target: 'es2020', alias: { module: './src/nodeshim.js' }, logOverride: { 'empty-import-meta': 'silent' }, write: false });
const js = r.outputFiles[0].text.replace(/<\/script/g, '<\\/script'), a = fs.readFileSync(glb).toString('base64');
fs.writeFileSync(out, fs.readFileSync('tools/shoulder-lab/page.html', 'utf8').replace('<!--ATHLETE-->', () => `<script type="text/plain" id="athlete">${a}</script>`).replace('/*LAB*/', () => js)); console.log(out, fs.statSync(out).size);
