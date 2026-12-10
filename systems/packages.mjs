import fs from 'node:fs/promises';
import path from 'node:path';
import {constants as C} from 'node:fs';
import {randomUUID} from 'node:crypto';
import {Supervisor} from './supervisor.mjs';
const validId=s=>typeof s==='string'&&/^[a-z][a-z0-9-]{0,63}$/.test(s);
const permissions=new Set(['system','process','fs','ipc']);
function requireThat(ok,msg){if(!ok)throw Error(msg)}
export function validatePackage(p){
 requireThat(p&&typeof p==='object'&&!Array.isArray(p),'Invalid package');
 const m=p.manifest;requireThat(m&&validId(m.id),'Invalid application identity');
 requireThat(typeof m.name==='string'&&m.name.length>0&&m.name.length<=100,'Invalid name');
 requireThat(typeof m.version==='string'&&/^\d+\.\d+\.\d+$/.test(m.version),'Invalid version');
 requireThat(Array.isArray(m.permissions)&&m.permissions.length<=4&&new Set(m.permissions).size===m.permissions.length&&m.permissions.every(x=>permissions.has(x)),'Invalid permissions');
 for(const k of ['sendTo','receiveFrom'])requireThat(Array.isArray(m[k]??[])&&(m[k]??[]).length<=64&&(m[k]??[]).every(validId),'Invalid IPC peer list');
 requireThat(p.files&&typeof p.files==='object'&&!Array.isArray(p.files),'Missing source files');
 let entries=Object.entries(p.files);requireThat(entries.length>0&&entries.length<=64,'Source file count limit');
 let total=0;const paths=new Set();for(const [n,v] of entries){requireThat(/^(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-]+\.ptn$/.test(n)&&n.length<=240&&typeof v==='string','Invalid source path');const key=n.toLowerCase();requireThat(!paths.has(key),'Conflicting source paths');paths.add(key);requireThat(!n.split('/').some(part=>/^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(part)),'Reserved source path');total+=Buffer.byteLength(v)}
 requireThat(total<=4000000,'Source size limit');requireThat(typeof m.entry==='string'&&Object.hasOwn(p.files,m.entry),'Missing entry point');
 return JSON.parse(JSON.stringify(p));
}
async function privateDir(dir){await fs.mkdir(dir,{recursive:true,mode:0o700});let s=await fs.lstat(dir);requireThat(s.isDirectory()&&!s.isSymbolicLink(),'Unsafe data directory');}
export class PackageSupervisor extends Supervisor {
 constructor(opts){super(opts);this.base=path.resolve(opts.root);this.audit=[];this.auditSession=randomUUID();this.serial=new Map();this.on('restart',(id,attempt)=>this.record('restart',id,{attempt}));}
 record(event,id,detail={}){const entry={time:new Date().toISOString(),event,id,...detail};this.audit.push(entry);if(this.audit.length>1000)this.audit.shift();}
 async saveAudit(){await privateDir(this.base);await fs.writeFile(path.join(this.base,'audit-'+this.auditSession+'.jsonl'),this.audit.map(x=>JSON.stringify(x)).join('\n')+'\n',{mode:0o600});}
 launchPackage(input,{grants=[],sendTo=[],receiveFrom=[],restarts=0,maxSteps=1000000,timeoutMs=this.timeoutMs}={}){
  const p=validatePackage(input),m=p.manifest;
  requireThat(Array.isArray(grants)&&grants.every(x=>m.permissions.includes(x)),'Grant exceeds manifest');
  for(const [k,arr] of [['sendTo',sendTo],['receiveFrom',receiveFrom]])requireThat(Array.isArray(arr)&&arr.every(x=>(m[k]??[]).includes(x)),'Peer grant exceeds manifest');
  requireThat(![...this.apps.values()].some(a=>!a.done&&a.identity===m.id),'Application already running');
  const id=super.launch(p.files[m.entry],{name:m.name,entry:m.entry,files:p.files,permissions:grants,restarts,maxSteps,timeoutMs});
  Object.assign(this.apps.get(id),{identity:m.id,sendTo:[...sendTo],receiveFrom:[...receiveFrom]});this.record('launch',id,{identity:m.id,grants});this.wait(id).then(r=>this.record('exit',id,{status:r.status,attempts:r.attempts}));return id;
 }
 send(from,to,value){let a=this.apps.get(from),b=this.apps.get(to);if(a?.identity||b?.identity){requireThat(a?.identity&&b?.identity&&a.permissions.includes('ipc')&&a.sendTo.includes(b.identity)&&b.receiveFrom.includes(a.identity),'IPC peer denied');}return super.send(from,to,value);}
 async rpc(a,op,args){try{if(!a.identity||typeof op!=='string'||!op.startsWith('fs.'))return await super.rpc(a,op,args);requireThat(a.permissions.includes('fs'),'Permission denied: fs');requireThat(!a.done&&!a.stopping&&!a.expired,'Process stopped');let previous=this.serial.get(a.identity)||Promise.resolve();let next=previous.catch(()=>{}).then(()=>this.privateFile(a,op.slice(3),args));this.serial.set(a.identity,next);try{return await next}finally{if(this.serial.get(a.identity)===next)this.serial.delete(a.identity)}}catch(e){this.record('rpc-error',a.id,{operation:op,message:String(e.message).slice(0,240)});throw e}}
 async privateFile(a,method,args){requireThat(!a.done&&!a.stopping&&!a.expired,'Process stopped');requireThat(Array.isArray(args),'Invalid RPC');let parent=path.join(this.base,'apps');await privateDir(this.base);await privateDir(parent);let root=path.join(parent,a.identity);await privateDir(root);if(method==='list')return (await fs.readdir(root)).filter(n=>!n.startsWith('.')).sort();let name=args[0];requireThat(typeof name==='string'&&/^[a-zA-Z0-9_][a-zA-Z0-9_.-]{0,127}$/.test(name),'Only simple private file names allowed');let dest=path.join(root,name);let st=await fs.lstat(dest).catch(e=>{if(e.code==='ENOENT')return null;throw e});requireThat(!st||(st.isFile()&&st.nlink===1),'Unsafe private file');if(method==='read'){let f=await fs.open(dest,C.O_RDONLY|C.O_NOFOLLOW);try{let s=await f.stat();requireThat(s.isFile()&&s.nlink===1&&s.size<=1000000,'Invalid file');return await f.readFile('utf8')}finally{await f.close()}}
 if(method==='write'){let text=args[1];requireThat(typeof text==='string'&&Buffer.byteLength(text)<=1000000,'File size limit');requireThat(st||(await fs.readdir(root)).length<64,'File count limit');let tmp=path.join(root,'.tmp-'+randomUUID());try{await fs.writeFile(tmp,text,{mode:0o600,flag:'wx'});await fs.rename(tmp,dest)}finally{await fs.rm(tmp,{force:true})}return true}throw Error('Unknown filesystem operation');}
 async close(){await super.close();await Promise.allSettled([...this.serial.values()]);await this.saveAudit();}
}
