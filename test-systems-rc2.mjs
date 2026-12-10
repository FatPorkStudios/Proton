import assert from 'node:assert/strict';
import {mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {Supervisor} from './systems/supervisor.mjs';
import {validatePackage} from './systems/packages.mjs';
const pkg={manifest:{id:'demo',name:'Demo',version:'1.0.0',entry:'main.ptn',permissions:[]},files:{'main.ptn':'print(1)'}};
assert.throws(()=>validatePackage({...pkg,files:{...pkg.files,'Main.ptn':'print(2)'}}),/Conflicting/);
assert.throws(()=>validatePackage({...pkg,files:{...pkg.files,'CON.ptn':'print(2)'}}),/Reserved/);
assert.throws(()=>validatePackage({...pkg,manifest:{...pkg.manifest,permissions:['fs','fs']}}),/permissions/);
const root=await mkdtemp(path.join(tmpdir(),'ptn-rc2-'));const s=new Supervisor({root,maxApps:8});
try{
 for(let batch=0;batch<4;batch++){
 const ids=Array.from({length:8},()=>s.launch('var x=0\nrepeat 2000 { x += 1 }\nprint(x)'));
 assert.throws(()=>s.launch('print(1)'),/Process limit/);
 for(const id of ids){const r=await s.wait(id);assert.deepEqual(r.output,['2000']);assert(s.reap(id));}
 }
 const id=s.launch('import time\ntime.sleep(10)',{permissions:['ipc'],timeoutMs:5000});
 for(let i=0;i<64;i++)s.send(0,id,i);
 assert.throws(()=>s.send(0,id,65),/Mailbox full/);
 assert.throws(()=>s.send(0,id,'x'.repeat(65537)),/Message size/);
 await assert.rejects(s.rpc(s.apps.get(id),'ipc.receive.extra',[]),/Invalid RPC/);
 s.stop(id);assert.equal((await s.wait(id)).status,'cancelled');s.reap(id);
 const deadline=s.launch('import time\ntime.sleep(10)',{timeoutMs:50,restarts:1});const r=await s.wait(deadline);assert.equal(r.attempts,2);assert.match(r.error.message,/deadline/);s.reap(deadline);
 assert.equal(s.list().length,0);console.log('RC2: malformed packages, 32 concurrent-batch launches, process limits, IPC caps, malformed RPC, cancellation, deadline retries and cleanup passed');
}finally{await s.close();await rm(root,{recursive:true,force:true});}
