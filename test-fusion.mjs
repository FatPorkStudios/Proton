import {run} from './proton.mjs';import assert from 'node:assert/strict';import fs from 'node:fs';let count=0;
async function test(source,expected=[],setup={}){let calls=[],frames=0;let r=await run(source,{maxSteps:10000,permissions:['storage'],host:async(op,a)=>{calls.push([op,a]);if(op==='frame'){if(++frames>20)throw Error('test frame limit');return {dt:1/60,keys:['w'],mouse:[4,5,true],pads:[],events:frames===1?[{id:2,type:'click'}]:[]}}return setup[op]?.(a)??null}});assert.equal(r.ok,true,JSON.stringify(r));assert.deepEqual(r.output,expected);count++;return calls}
let c=await test('import graphics\nvar w = graphics.Window(100,100)\nvar n = 0\nw.update(dt) {\n n++\n if n == 2 { w.close() }\n}\nw.draw(c) { c.circle(10,10,5,"red") }\nw.run()\nprint(n)',['2']);assert(c.some(x=>x[0]==='draw'&&x[1][0]==='circle'));
await test('import game\nvar w = game.World(100,100)\nvar p = w.sprite("",0,0,10,10)\nvar q = w.sprite("",5,5,10,10)\nprint(p.touches(q))\nw.update(dt) {\n print(game.key("w"))\n w.close()\n}\nw.run()',['true','true']);
await test('import ui\nvar w = ui.Window("Test")\nvar l = ui.Label("0")\nvar b = ui.Button("Click")\nb.onClick {\n l.text = "1"\n print(l.text)\n w.close()\n}\nw.add(l)\nw.add(b)\nw.show()',['1']);
await test('import physics\nvar w = physics.World(0,100)\nvar b = w.rectangle(0,0,10,10)\nw.step(0.05)\nprint(b.vy)',['5']);
let storage=new Map();await test('import storage\nstorage.set("score","42")\nprint(storage.get("score"))',['42'],{storageSet:a=>storage.set(...a)&&null,storageGet:a=>storage.get(a[0])});
await test('import fs\nprint(fs.read("hello.txt"))\nfs.write("out.txt","Hello")',['Hello'],{assetText:()=> 'Hello'});
await test('import audio\naudio.tone(440,0.1)\naudio.stop()');
await test(fs.readFileSync('examples/turtle.ptn','utf8'));
await test('import vector\nimport animation\nimport color\nprint(vector.length(vector.vec2(3,4)))\nprint(animation.lerp(0,10,0.5))\nprint(color.rgb(255,0,0))',['5','5','rgb(255,0,0)']);
console.log(count+' Fusion tests passed');
