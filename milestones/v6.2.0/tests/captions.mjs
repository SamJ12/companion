import assert from 'node:assert/strict';
import {wordTime,scrollStep} from '../captions.js';
assert.equal(wordTime('1.25s'),1.25);assert.equal(wordTime('250ms'),.25);assert.equal(wordTime('bad',.5),.5);assert.equal(wordTime('.2s',.6),.6);
assert.equal(scrollStep(0,100,.016,true),100);assert.equal(scrollStep(99.8,100,.016),100);let y=0;for(let i=0;i<30;i++){const z=scrollStep(y,100,.016);assert(z>=y&&z<=100);y=z;}assert(y>99);console.log('Caption timing and scrolling checks passed');
