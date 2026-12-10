import assert from 'node:assert/strict';
import {safePath,version} from './orbit.mjs';
import {createProton} from './plugin.mjs';
import {importProject} from './project-archive.mjs';
import {mkdtemp,writeFile,rm,access} from 'node:fs/promises';
import {tmpdir} from 'node:os';import path from 'node:path';
assert.equal(version,'1.4.0-rc.2');
for(const invalid of ['../x.ptn','/x.ptn','x\\y.ptn','CON.ptn','dir/NUL.txt','dir/COM1.ptn','dir/LPT².ptn','foo /x.ptn','foo./x.ptn','x?.ptn','x\u0001.ptn']) assert.throws(()=>safePath(invalid),/Invalid project path/);
for(const valid of ['scripts/player.ptn','My Game/main.ptn','assets/concept.png'])assert.equal(safePath(valid),valid);
let reports=[];let engine=createProton({workerFactory:()=>{throw Error('Worker unavailable')},onDone:r=>reports.push(r)});assert.equal((await engine.run('')).error.message,'Worker unavailable');assert.equal(reports.length,1);
let terminated=0;engine=createProton({workerFactory:()=>({postMessage(){throw Error('Clone failed')},terminate(){terminated++}})});assert.equal((await engine.run('')).error.message,'Clone failed');assert.equal(terminated,1);
let w;engine=createProton({workerFactory:()=>w={postMessage(){},terminate(){terminated++}}});let result=engine.run('');w.onmessageerror();assert.match((await result).error.message,/decoded/);assert.equal(terminated,2);
result=engine.run('');engine.stop();assert.match((await result).error.message,/stopped/);assert.equal(terminated,3);
const root=await mkdtemp(path.join(tmpdir(),'proton-rc3-'));try{let file=path.join(root,'p.ptproj'),dest=path.join(root,'restored');await writeFile(file,JSON.stringify({format:'ptproj/1',manifest:{name:'demo',version:'1.0.0',entry:'main.ptn',permissions:[],dependencies:{}},files:{'main.ptn':'print(1)','Main.ptn':'print(2)'},assets:{}}));await assert.rejects(importProject(file,dest),/Conflicting project paths/);await assert.rejects(access(dest));}finally{await rm(root,{recursive:true,force:true})}
console.log('RC3 portable paths, worker lifecycle and archive conflict checks passed');
