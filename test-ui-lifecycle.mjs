import assert from 'node:assert/strict';
import {run} from './proton.mjs';
let calls=[],opens=0,frames=0;
let result=await run(`import ui
var w=ui.Window("Lifecycle")
var b=ui.Button("Hide")
var count=0
b.onClick {
    print(w.isVisible())
    count += 1
    if count == 1 { w.hide(); w.hide() } else { w.close(); w.close() }
}
w.add(b)
print(w.isVisible())
w.show()
print(w.isVisible())
print(count)
w.show()
print(w.isVisible())
print(count)
w.show()
print("done")`,{host:async(op,a)=>{calls.push([op,a]);if(op==='ui')return ++opens;if(op==='frame'){frames++;return {dt:.016,keys:[],mouse:[0,0,false],events:[{id:1,type:'click'}]}}return null}});
assert.equal(result.ok,true,JSON.stringify(result));assert.deepEqual(result.output,['false','true','false','1','true','false','2','done']);assert.equal(opens,1);assert.equal(frames,2);assert.deepEqual(calls.filter(([op])=>op==='closeWindow'),[['closeWindow',[1]]]);assert.deepEqual(calls.filter(([op])=>op==='hideWindow'),[['hideWindow',[1]]]);assert.deepEqual(calls.filter(([op])=>op==='showWindow'),[['showWindow',[1]]]);
assert.equal(calls.filter(([op])=>op==='controls').length,2);
let r=await run('import ui\nvar w=ui.Window("Closed")\nw.hide()\nw.close()\nw.show()\nprint(w.isVisible())',{host:async()=>{throw Error('Unexpected host call')}});assert.equal(r.ok,true,JSON.stringify(r));assert.deepEqual(r.output,['false']);
console.log('UI lifecycle: hide, reopen, preserve state, close, repeated calls and visibility passed');
