import assert from 'node:assert/strict';import {run} from './proton.mjs';
let frames=0,rows=[];let r=await run(`import ui
var w=ui.Window("Nested")
var row=ui.Row({"gap": 5})
var panel=ui.Scroll({"height": 100})
var b=ui.Button("Reset")
var n=ui.NumberField(10)
var list=ui.List(["A", "B"])
var pw=ui.Password("Password")
n.onChange(v) { print(v) }
b.onClick { n.value=99; panel.clear(); w.reset(); print(n.value); print(panel.count()); w.close() }
panel.add(n)
panel.add(b)
panel.add(list)
panel.add(pw)
row.add(panel)
w.add(row)
w.show()`,{maxSteps:10000,host:async(op,a)=>{if(op==='ui')return 1;if(op==='controls')rows=a[0];if(op==='frame'){if(++frames>2)throw Error('frame limit');return {dt:.016,keys:[],mouse:[0,0,false],events:[{id:2,type:'change',value:'12'},{id:1,type:'click'}]}}}});assert.equal(r.ok,true,JSON.stringify(r));assert.deepEqual(r.output,['12','10','4']);assert.equal(rows.length,6);assert.equal(rows[1][9],rows[0][0]);assert.equal(rows[2][9],rows[1][0]);assert.equal(Object.fromEntries(rows[1][8]).overflow,'auto');
let bad=await run(`import ui
var a=ui.Panel()
var b=ui.Panel()
a.add(b)
b.add(a)`);assert.equal(bad.ok,false);assert.match(bad.error.message,/Cyclic/);console.log('Nested layouts, scroll, events, reset identity, cycle rejection passed');
