import assert from 'node:assert/strict';
import {run} from './proton.mjs';
const examples=[
 ['import ui\nvar w = ui.Window("test")\nvar b=ui.Button("close")\nb.onClick { w.close(); w.close() }\nw.add(b)\nw.show()\nprint("done")','ui'],
 ['import graphics\nvar w=graphics.Window(100,100)\nw.update(dt) { w.close() }\nw.run()\nprint("done")','canvas'],
 ['import atom\nvar s=atom.Scene(100,100)\ns.onUpdate(dt) { s.close() }\ns.run()\nprint("done")','canvas']
];
for(const [source,open] of examples){let calls=[];let r=await run(source,{host:async(op,a)=>{calls.push([op,a]);if(op===open)return 42;if(op==='frame')return {dt:0.016,keys:[],mouse:[0,0,false],events:[{id:1,type:'click'}]};return null}});assert.equal(r.ok,true,JSON.stringify(r));assert.deepEqual(r.output,['done']);assert.deepEqual(calls.filter(([op])=>op==='closeWindow'),[['closeWindow',[42]]]);}
console.log('3 window lifecycle tests passed');
