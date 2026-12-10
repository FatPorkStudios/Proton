import assert from 'node:assert/strict';import {run} from './proton.mjs';
async function test(src,expected,clicks=[]){let calls=[],frame=0;let r=await run(src,{maxSteps:20000,host:async(op,a)=>{calls.push([op,a]);if(op==='canvas'||op==='ui')return 7;if(op==='frame'){if(++frame>8)throw Error('Frame limit');return {dt:.016,keys:[],mouse:[0,0,false],events:clicks[frame-1]??[]}}return null}});assert.equal(r.ok,true,JSON.stringify(r));assert.deepEqual(r.output,expected);assert(calls.some(([op,a])=>op==='resetViewport'&&a[0]===7));return calls}
await test(`import graphics
var w=graphics.Window(100,100)
w.update(dt) { w.reset(); w.close() }
w.run()
print("done")`,['done']);
await test(`import ui
var w=ui.Window("Reset")
var l=ui.Label("Original")
var b=ui.Button("Reset")
b.onClick { l.text="Changed"; l.move(40,50); w.reset(); print(l.text); w.close() }
w.add(l)
w.add(b)
w.show()`,['Original'],[[{id:2,type:'click'}]]);
await test(`import atom
var s=atom.Scene(100,100)
var c=s.cube()
s.onUpdate(dt => { c.position.x=30; s.reset(); print(c.position.x); s.close() })
s.run()`,['0']);
await test(`import game
var w=game.World(100,100)
var p=w.sprite("",10,20,10,10)
w.update(dt) { p.x=50; w.reset(); print(p.x); w.close() }
w.run()`,['10']);
console.log('Four reset API tests passed');
