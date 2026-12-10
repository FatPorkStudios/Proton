import assert from 'node:assert/strict';
import {tokenize,run} from './proton.mjs';

const samples=['var a = 1.2e-3\nvar b = 1..10','var rawName = raw"a\\b"\n// hi\nprint(rawName)','var x = 0\nrepeat 4 { x++ }','var y = 12.5\nvar z = 0.1E+4'];
assert.deepEqual(tokenize(samples[0]).filter(t=>t.k==='num').map(t=>t.v),[0.0012,1,10]);
assert.equal(tokenize(samples[1]).find(t=>t.k==='str').v,'a\\b');
assert.ok(tokenize(samples[2]).some(t=>t.v==='++'));
assert.deepEqual(tokenize(samples[3]).filter(t=>t.k==='num').map(t=>t.v),[12.5,1000]);
let r=await run('var x = 42\nfunc f() { if true { if true { return x } } }\nprint(f())');assert.equal(r.ok,true);assert.deepEqual(r.output,['42']);
console.log('5 RC1 regression checks passed');
