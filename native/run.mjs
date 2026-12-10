import {spawn} from 'node:child_process';
import {createInterface} from 'node:readline';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {run} from '../proton.mjs';
const file=process.argv[2];if(!file)throw Error('Usage: node native/run.mjs FILE.ptn');
const source=await readFile(file,'utf8');
const child=spawn(process.env.PROTON_PYTHON||'python3',['-u',fileURLToPath(new URL('host.py',import.meta.url)),...(process.argv.includes('--self-test')?['--self-test']:[])],{stdio:['pipe','pipe','inherit']});
let pending=new Map(),seq=0,dead=false;function fail(e){dead=true;for(const p of pending.values())p.reject(e);pending.clear()}
child.on('error',fail);child.on('exit',()=>fail(Error('Native host exited')));child.stdin.on('error',fail);
createInterface({input:child.stdout}).on('line',line=>{try{const r=JSON.parse(line),p=pending.get(r.id);if(p){pending.delete(r.id);r.error?p.reject(Error(r.error)):p.resolve(r.value)}}catch(e){fail(e)}});
const host=(op,args)=>new Promise((resolve,reject)=>{if(dead)return reject(Error('Native host unavailable'));let id=++seq;pending.set(id,{resolve,reject});child.stdin.write(JSON.stringify({id,op,args})+'\n')});
try{let r=await run(source,{host,onOutput:console.log,maxSteps:100000000});if(!r.ok){console.error(r.error.message);process.exitCode=1}}finally{child.stdin.end();child.kill()}
