import assert from 'node:assert/strict';import fs from 'node:fs/promises';import os from 'node:os';import path from 'node:path';import {Supervisor} from './systems/supervisor.mjs';
let root=await fs.mkdtemp(path.join(os.tmpdir(),'proton-systems-'));let s=new Supervisor({root,timeoutMs:2500});try{
let a=s.launch('import system\nprint(system.info()["platform"])',{permissions:['system']});assert.deepEqual((await s.wait(a)).output,[os.platform()]);
a=s.launch('import fs\nfs.write("test.txt", "hello")\nprint(fs.read("test.txt"))',{permissions:['fs']});assert.deepEqual((await s.wait(a)).output,['hello']);
a=s.launch('import fs\nfs.read("../test.txt")',{permissions:['fs']});assert.match((await s.wait(a)).error.message,/private file/);
a=s.launch('import system\nsystem.info()');assert.match((await s.wait(a)).error.message,/Permission denied/);
a=s.launch('throw "crash"',{restarts:2});assert.equal((await s.wait(a)).attempts,3);
let receiver=s.launch('import ipc\nvar m=ipc.receive(2000)\nprint(m["value"])',{permissions:['ipc']});let sender=s.launch(`import ipc\nipc.send(${receiver}, "hello")`,{permissions:['ipc']});assert.equal((await s.wait(sender)).ok,true);assert.deepEqual((await s.wait(receiver)).output,['hello']);
a=s.launch('import time\nvar t=spawn { await time.sleep(60)\n print("bad") }\nt.cancel()\nprint("ok")');assert.deepEqual((await s.wait(a)).output,['ok']);
a=s.launch('import time\ntime.sleep(60)');s.stop(a);assert.equal((await s.wait(a)).status,'cancelled');
a=s.launch('import time\ntime.sleep(60)');assert.match((await s.wait(a)).error.message,/deadline/);
a=s.launch('import process\nprint(process.self())',{permissions:['process']});assert.deepEqual((await s.wait(a)).output,[String(a)]);
a=s.launch('import time\nvar t=spawn { await time.sleep(60)\n print("bad") }\ntime.sleep(0.03)\nt.cancel()\nprint("awake")');assert.deepEqual((await s.wait(a)).output,['awake']);
console.log('11 systems scenarios passed');}finally{await s.close();await fs.rm(root,{recursive:true,force:true})}
