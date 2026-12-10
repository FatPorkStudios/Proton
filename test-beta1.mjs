import assert from 'node:assert/strict';import {run} from './proton.mjs';
let r=await run(`import game
var w=game.World(100,100)
var t=w.tilemap([[1,0]],32,{1:"red"})
var s=w.sprite("",4,4,10,10)
print(t.collides(s))
s.x=40
print(t.collides(s))`,{host:async()=>null});assert.equal(r.ok,true,JSON.stringify(r));assert.deepEqual(r.output,['true','false']);
r=await run(`import ui
var w=ui.Window("Test")
var s=ui.Slider(0,100,20)
var d=ui.Dropdown(["A","B"])
s.onChange(v) { print(v) }
d.onChange(v) { print(v)\n w.close() }
w.add(s)
w.add(d)
w.show()`,{host:async(op,a)=>op==='frame'?{dt:.02,keys:[],mouse:[0,0,false],events:[{id:1,type:'change',value:'35'},{id:2,type:'change',value:'B'}]}:null});assert.equal(r.ok,true,JSON.stringify(r));assert.deepEqual(r.output,['35','B']);
r=await run(`import physics
var w=physics.World(0,100)
var b=w.rectangle(0,0,10,10)
var f=w.rectangle(0,10,30,10,true)
b.onCollision(other) { print("hit") }
w.step(0.05)`,{});assert.equal(r.ok,true,JSON.stringify(r));assert.deepEqual(r.output,['hit']);
let calls=[];r=await run('import audio\naudio.volume(0.5)',{host:async(op,a)=>{calls.push([op,a]);return null}});assert.equal(r.ok,true);assert.deepEqual(calls,[['audioVolume',[.5]]]);
console.log('Photon Beta 1: 4 runtime scenarios passed');
