import assert from 'node:assert/strict';import fs from 'node:fs/promises';import os from 'node:os';import path from 'node:path';import {PackageSupervisor,validatePackage} from './systems/packages.mjs';
const root=await fs.mkdtemp(path.join(os.tmpdir(),'ptn-a3-'));const pkg=(id,source,permissions=[],sendTo=[],receiveFrom=[])=>({manifest:{id,name:id,version:'1.0.0',entry:'main.ptn',permissions,sendTo,receiveFrom},files:{'main.ptn':source}});let s=new PackageSupervisor({root});try{
 assert.throws(()=>validatePackage(pkg('../bad','print(1)')),/identity/);assert.throws(()=>s.launchPackage(pkg('a','print(1)'),{grants:['fs']}),/manifest/);
 let id=s.launchPackage(pkg('notes','import fs\nfs.write("note.txt","persist")',['fs']),{grants:['fs']});assert.equal((await s.wait(id)).ok,true);await s.close();s=new PackageSupervisor({root});
 id=s.launchPackage(pkg('notes','import fs\nprint(fs.read("note.txt"))',['fs']),{grants:['fs']});assert.deepEqual((await s.wait(id)).output,['persist']);
 id=s.launchPackage(pkg('other','import fs\nfs.read("note.txt")',['fs']),{grants:['fs']});assert.equal((await s.wait(id)).ok,false);
 id=s.launchPackage(pkg('notes','import fs\nfs.read("../note.txt")',['fs']),{grants:['fs']});assert.match((await s.wait(id)).error.message,/private file/);
 await fs.symlink('/etc/passwd',path.join(root,'apps/notes/link'));id=s.launchPackage(pkg('notes','import fs\nfs.read("link")',['fs']),{grants:['fs']});assert.match((await s.wait(id)).error.message,/Unsafe/);
 id=s.launchPackage(pkg('notes','import fs\nfs.list()',['fs']));assert.match((await s.wait(id)).error.message,/Permission denied/);
 const r=s.launchPackage(pkg('receiver','import ipc\nvar m=ipc.receive(3000)\nprint(m["value"])',['ipc'],[],['sender']),{grants:['ipc'],receiveFrom:['sender']});
 id=s.launchPackage(pkg('intruder',`import ipc\nipc.send(${r},"bad")`,['ipc'],['receiver']),{grants:['ipc'],sendTo:['receiver']});assert.match((await s.wait(id)).error.message,/peer denied/);
 id=s.launchPackage(pkg('sender',`import ipc\nipc.send(${r},"ok")`,['ipc'],['receiver']),{grants:['ipc'],sendTo:['receiver']});assert.equal((await s.wait(id)).ok,true);assert.deepEqual((await s.wait(r)).output,['ok']);
 await s.close();assert.match(await fs.readFile(path.join(root,'audit-'+s.auditSession+'.jsonl'),'utf8'),/rpc-error/);console.log('Alpha 3 package, persistence, permission, path, peer and audit assertions passed');
}finally{await s.close();await fs.rm(root,{recursive:true,force:true})}
