import {run} from './proton.mjs';import assert from 'node:assert/strict';
let n=0;
async function bad(source,pattern,options={}){const r=await run(source,options);assert.equal(r.ok,false,JSON.stringify(r));assert.match(r.error.message,pattern);n++}
await bad('print("abcdef")',/Output limit/,{maxOutputChars:5});
await bad('repeat 10 { print("abc") }',/Output limit/,{maxOutputChars:12});
await bad('import storage\nstorage.set("x","y")',/permission/i,{host:()=>{throw Error('Host should not be called')}});
await bad('import db\ndb.open("test")',/permission/i,{host:()=>{throw Error('Host should not be called')}});
await bad(' '.repeat(4000001),/source size/i);
let r=await run('var a=0\nrepeat 4 { a++\nprint("Value {a}") }');assert.equal(r.ok,true);assert.deepEqual(r.output,['Value 1','Value 2','Value 3','Value 4']);n++;
let large='x'.repeat(1100000);await bad('var a="'+large+'"\nprint(a+a)',/String size limit/);
await bad('var a="'+large+'"\nprint("{a}{a}")',/String size limit/);
console.log(n+' release safety checks passed');
