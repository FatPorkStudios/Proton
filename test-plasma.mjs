import {run} from './proton.mjs';import assert from 'node:assert/strict';let count=0;
async function test(s,out,opts={}){let r=await run(s,opts);assert.equal(r.ok,true,JSON.stringify(r));assert.deepEqual(r.output,out);count++}
async function fail(s,opts={}){assert.equal((await run(s,opts)).ok,false);count++}
await test('async func f() { return 3 }\nvar t=f()\nprint(await t)',['3']);
await test('import time\nvar t=spawn { await time.sleep(0.01)\n return 7 }\nprint("main")\nprint(await t)',['main','7']);
await test('reactive var x=0\nwatch x { print(x) }\nx=2\nx=2',['2']);
await test('from "./lib" import double\nprint(double(3))',['6'],{files:{'lib.ptn':'export func double(x) => x*2'}});
await test('from "./a" import x\nprint(x)',['4'],{files:{'a.ptn':'from "./sub/b" import y\nexport var x=y+1','sub/b.ptn':'export const y=3'}});
await fail('from "./a" import x',{files:{'a.ptn':'var x=3'}});
await fail('from "./a" import x',{files:{'a.ptn':'from "./a" import x'}});
await fail('from "../a" import x');
await test('import time\ntime.after(0.001) { print("yes") }',['yes']);
await test('import time\nvar t= time.every(0.001, () => print("tick"))\nt.cancel()',[]);
await fail('import http\nhttp.get("https://example.com")');
await test('requires network\nimport http\nvar r=await http.get("https://example.com")\nprint(r.status,r.json()["x"])',['200 4'],{permissions:['network'],fetch:async()=>new Response('{"x":4}')});
await test('import url\nprint(url.parse("https://example.com/a").path)',['/a']);
let store=new Map();await test('import db\nvar d=db.open("test")\nvar c=d.collection("scores")\nawait c.insert({"name":"Alex","score":5})\nprint(c.find({"name":"Alex"})[0]["score"])',['5'],{permissions:['storage'],host:async(op,a)=>op==='storageGet'?store.get(a[0]):store.set(...a)&&null});
class FakeSocket{constructor(){queueMicrotask(()=>this.onopen())}send(s){queueMicrotask(()=>this.onmessage({data:s}))}close(){this.onclose?.()}get bufferedAmount(){return 0}}
await test('import net\nvar s=net.WebSocket("wss://example.com")\nawait s.connect()\ns.send("hi")\nprint(await s.receive())\ns.close()',['hi'],{permissions:['network'],WebSocket:FakeSocket});
console.log(count+' Plasma tests passed');
