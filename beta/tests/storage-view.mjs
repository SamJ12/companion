import assert from 'node:assert/strict';
import { size, human, sort, quick, KINDS } from '../storage-view.js';
assert.equal(size({ name: 'ab', blob: new Blob(['12345']) }), 4 + 2 + 4 + 5); assert.equal(size(new Uint8Array(7)), 7); assert.equal(size(null), 0);
assert.equal(human(412e6), '412 MB'); assert.equal(human(3.21e6), '3.2 MB'); assert.equal(human(900), '1 KB'); assert.equal(human(0), '0 KB'); assert.equal(human(38e9), '38 GB');
const name = id => ({ gwen: 'Gwen' }[id] || ''), kind = (k, v = {}) => sort(k, v, name);
assert.deepEqual(kind('m:gwen', { name: 'x.glb' }), ['models', 'Gwen']); assert.deepEqual(kind('m:zz', { name: 'x.glb' }), ['models', 'x.glb']); assert.deepEqual(kind('mu:gwen', { name: 'Song.mp3' }), ['music', 'Song.mp3']);
assert.equal(kind('bg:places:gwen')[1], 'Places with Gwen'); assert.equal(kind('hero/gwen')[0], 'pics'); assert.equal(kind('motion/abc')[0], 'moves'); assert.equal(kind('settings/brain')[1], 'Settings');
assert.equal(quick('companion-beta:cmp_gwen_hist'), 'Chats'); assert.equal(quick('cmp_mo_gwen_first_kiss'), 'Moment pictures and selfies'); assert.equal(quick('cmp_beta_daily_gwen'), 'Scores and daily tasks'); assert.equal(quick('companion-beta:cmp_brain'), 'Settings');
assert.equal(new Set(KINDS.map(k => k[2])).size, KINDS.length); console.log('Storage view checks passed');
