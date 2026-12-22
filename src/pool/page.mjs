// Writes the app's page (beta/pool/index.html) from index.src.html.
import { readFileSync, writeFileSync } from 'node:fs';
const v = process.argv[2] || '1';
writeFileSync('beta/pool/index.html', readFileSync('src/pool/index.src.html', 'utf8')
  .replace(/<meta name="claude:search"[^>]*>\n/, '')
  .replace('<meta charset="utf-8">', '<meta charset="utf-8"><base href="../../">')
  .replace('initial-scale=1"', 'initial-scale=1,viewport-fit=cover"')
  .replace('--top:0px;--bot:0px', '--top:env(safe-area-inset-top,0px);--bot:env(safe-area-inset-bottom,0px)')
  .replace('<!--SCRIPTS-->', `<script type="module" src="beta/pool/pool.js?v=${v}"></script>`));
