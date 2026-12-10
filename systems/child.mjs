import {run} from '../proton.mjs';
import {AsyncLocalStorage} from 'node:async_hooks';
const context=new AsyncLocalStorage();
let startedRun=false;let next=0, pending=new Map();
const started=process.hrtime.bigint();
function report(){if(!process.connected)return;const m=process.memoryUsage(),cpu=process.cpuUsage();process.send({type:'metrics',metrics:{rss:m.rss,heapUsed:m.heapUsed,heapTotal:m.heapTotal,cpuUserUs:cpu.user,cpuSystemUs:cpu.system,uptimeMs:Number((process.hrtime.bigint()-started)/1000000n),pendingRPC:pending.size}},()=>{});}
const telemetry=setInterval(report,250);telemetry.unref();

function rpc(op,args){return new Promise((resolve,reject)=>{if(pending.size>=64){reject(Error('RPC limit exceeded'));return}let id=++next;pending.set(id,{resolve,reject});process.send({type:'rpc',id,op,args},err=>{if(err&&pending.delete(id))reject(err)});})}
process.on('disconnect',()=>process.exit(1));
process.on('message',async m=>{if(m.type==='reply'){let p=pending.get(m.id);if(p){pending.delete(m.id);m.error?p.reject(Error(m.error)):p.resolve(m.value)}return}if(m.type!=='start'||startedRun)return;startedRun=true;
try{let result=await run(m.source,{files:m.files||{},entry:m.entry,maxSteps:m.maxSteps,permissions:m.permissions,systemRPC:rpc,taskContext:context,yieldControl:()=>new Promise(r=>setImmediate(r)),onOutput:s=>process.send({type:'output',text:s})});report();process.send({type:'result',result},()=>process.exit(result.ok?0:1));}catch(e){process.send({type:'result',result:{ok:false,error:{message:e.message}}},()=>process.exit(1));}});
