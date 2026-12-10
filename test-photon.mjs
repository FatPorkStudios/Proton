import assert from 'node:assert/strict';import {run} from './proton.mjs';import {definition,hover} from './quark.mjs';
assert.deepEqual(definition('var apple = 1\nprint(apple)',1,7),{line:0,character:4,length:5,kind:'var',name:'apple'});
assert.equal(hover('func f() => 1\nf()',1,0),'func f (document declaration)');
assert.equal(definition('var x=1\nvar x=2\nprint(x)',2,6),null);
let calls=[];let r=await run(`import game
var w=game.World(100,100)
var tiles=w.tilemap([[1,0],[0,1]],16,{1:"red"})
print(tiles.tileAt(0,0))
w.camera.x=5
w.particle(20,20,10,0,1,3,"gold")
w.draw(c) { w.close() }
w.run()`,{host:async(op,a)=>{calls.push([op,a]);if(op==='frame')return {dt:.02,keys:[],mouse:[0,0,false]};return null}});assert.equal(r.ok,true,JSON.stringify(r));assert.deepEqual(r.output,['1']);assert(calls.some(([op,a])=>op==='draw'&&a[0]==='rect'&&a[1]===-5&&a[5]==='red'));assert(calls.some(([op,a])=>op==='draw'&&a[0]==='circle'&&Math.abs(a[1]-15.2)<.001));
r=await run(`import game
var w=game.World(100,100)
var t=w.tilemap([[1]],0,{1:"red"})`,{host:async()=>null});assert.equal(r.ok,false);
console.log('8 Photon/Quark checks passed');
