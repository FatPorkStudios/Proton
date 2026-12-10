import assert from 'node:assert/strict';
import {run} from './proton.mjs';
let calls=[],frame=0;
let r=await run(`import ui
var w = ui.Window("Test", 400, 300)
var b = ui.Button("Exit", 20, 40, 120, 36, {"color":"white"})
var c = ui.Checkbox("Music", false, 10, 100, 150, 30)
var p = ui.Progress(25, 100, 10, 150, 200, 20)
var l = ui.Label("Label")
var im = ui.Image("test.png", 200, 10, 50, 50)
var t = ui.TextArea("Notes", 20, 200, 200, 80)
c.onChange(v) { print(v) }
b.onClick { w.close() }
b.move(30, 50)
b.resize(140, 40)
w.add(b)
w.add(c)
w.add(p)
w.add(l)
w.add(im)
w.add(t)
w.show()`,{host:async(op,a)=>{calls.push([op,a]);if(op==='ui')return 1;if(op==='frame')return {dt:.016,keys:[],mouse:[0,0,false],events:++frame===1?[{id:2,type:'change',value:true},{id:1,type:'click'}]:[]};return null},maxSteps:10000});
assert.equal(r.ok,true,JSON.stringify(r));assert.deepEqual(r.output,['true']);let rows=calls.find(x=>x[0]==='controls')[1][0];assert.deepEqual(Object.fromEntries(rows[0][8]),{color:'white',position:'absolute',left:30,top:50,width:140,height:40});assert.equal(rows[1][1],'checkbox');assert.equal(rows[2][3],25);assert.deepEqual(rows[3][8],[]);assert.equal(rows[4][1],'image');assert.equal(rows[5][1],'textarea');console.log('Placement and new controls passed');
