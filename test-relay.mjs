import assert from 'node:assert/strict';import {run} from './proton.mjs';import {spawn} from 'node:child_process';import {once} from 'node:events';
const server=spawn('python',['-u','relay.py'],{stdio:['ignore','pipe','inherit']});try{await Promise.race([once(server.stdout,'data'),new Promise((_,reject)=>setTimeout(()=>reject(Error('Relay startup timeout')),3000))]);let ready;const signal=new Promise(r=>ready=r);const a=run(`import multiplayer
var s=multiplayer.Session("ws://127.0.0.1:8765")
s.join("test")
print("ready")
var m=s.receive()
print(m["data"])
s.close()`,{permissions:['network'],onOutput:t=>{if(t==='ready')ready()}});await Promise.race([signal,a.then(r=>{throw Error(JSON.stringify(r))}),new Promise((_,r)=>setTimeout(()=>r(Error('Join timeout')),3000))]);const b=await run(`import multiplayer
var s=multiplayer.Session("ws://127.0.0.1:8765")
s.join("test")
s.broadcast("hello")
s.close()`,{permissions:['network']});assert.equal(b.ok,true,JSON.stringify(b));let result=await Promise.race([a,new Promise((_,r)=>setTimeout(()=>r(Error('Message timeout')),3000))]);assert.equal(result.ok,true,JSON.stringify(result));assert.deepEqual(result.output,['ready','hello']);console.log('Live local multiplayer relay scenario passed');}finally{server.kill()}
