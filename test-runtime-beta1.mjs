import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {Supervisor} from './systems/supervisor.mjs';
import {PackageSupervisor} from './systems/packages.mjs';
const root=await fs.mkdtemp(path.join(os.tmpdir(),'ptn-beta1-'));
const s=new Supervisor({root,timeoutMs:5000,heapMB:64});
try {
 assert.throws(()=>s.launch('print(1)',{timeoutMs:0}),/deadline/);
 assert.throws(()=>s.launch('print(1)',{maxSteps:Infinity}),/budget/);
 let id=s.launch('import time\nvar timer=time.every(60, () => print("bad"))\ntime.sleep(0.02)\ntimer.cancel()\nprint("cancelled")');
 assert.deepEqual((await s.wait(id)).output,['cancelled']);
 assert(s.reap(id)); assert(!s.reap(id)); assert.throws(()=>s.wait(id),/Unknown/);
 id=s.launch('import time\ntime.sleep(0.7)\nprint("done")');
 assert(!s.reap(id));
 let deadline=Date.now()+4000;while(!s.stats().find(x=>x.id===id)?.metrics&&Date.now()<deadline)await new Promise(r=>setTimeout(r,20));
 let stats=s.stats().find(x=>x.id===id);assert(stats.metrics.rss>0);assert(stats.metrics.heapUsed>0);assert(stats.metrics.cpuUserUs>=0);
 assert((await s.wait(id)).ok);assert.equal(s.apps.get(id).source,null);assert.equal(s.apps.get(id).files,null);assert.equal(s.apps.get(id).child,null);assert(s.reap(id));
 id=s.launch('import time\ntime.sleep(1)',{timeoutMs:100});assert.match((await s.wait(id)).error.message,/deadline/);s.reap(id);
 id=s.launch('import task\nimport time\nvar t=spawn { time.sleep(0.005)\nprint("timer") }\nvar x=0\nrepeat 40000 { x += 1 }\nprint(x)\nprint(task.active())',{maxSteps:1000000});let r=await s.wait(id);assert(r.ok,JSON.stringify(r));assert.deepEqual(r.output,['timer','40000','0']);s.reap(id);
 id=s.launch('import process\nprint(process.stats()[0]["id"])',{permissions:['process']});assert.deepEqual((await s.wait(id)).output,[String(id)]);s.reap(id);
 id=s.launch('import process\nprocess.stats()');assert.match((await s.wait(id)).error.message,/Permission denied/);s.reap(id);
 for(let i=0;i<5;i++){id=s.launch('print(1)');assert((await s.wait(id)).ok);s.reap(id)}assert.equal(s.list().length,0);
 console.log('Beta 1: deadline and budget validation, timer cancellation, live telemetry, completed process cleanup, cooperative scheduling, history reaping passed');
}finally{await s.close();await fs.rm(root,{recursive:true,force:true})}
