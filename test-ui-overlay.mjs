import assert from 'node:assert/strict';
import {run} from './proton.mjs';
let calls=[],frame=0;
let r=await run(`import graphics
import ui
var w = graphics.Window(320, 240, "Overlay")
var panel = ui.Panel({"direction": "row", "gap": 8})
var score = ui.Label("Score", {"color": "white"})
var button = ui.Button("Close", {"background": "#3355ff", "radius": 12})
button.onClick { w.close() }
panel.add(score)
panel.add(button)
w.overlay(panel)
w.draw(c) { c.clear("black") }
w.run()
print("done")`,{host:async(op,a)=>{calls.push([op,a]);if(op==='canvas')return 1;if(op==='frame')return {dt:.016,keys:[],mouse:[0,0,false],events:++frame===2?[{id:2,type:'click'}]:[]};return null},maxSteps:10000});
assert.equal(r.ok,true,JSON.stringify(r));assert.deepEqual(r.output,['done']);let controls=calls.find(x=>x[0]==='controls')[1];assert.equal(controls[2],true);assert.deepEqual(controls[0][1][8],[['background','#3355ff'],['radius',12]]);assert.deepEqual(controls[1],[['direction','row'],['gap',8]]);assert.equal(calls.filter(x=>x[0]==='canvas').length,1);assert.equal(calls.filter(x=>x[0]==='ui').length,0);console.log('Overlay integration passed');
