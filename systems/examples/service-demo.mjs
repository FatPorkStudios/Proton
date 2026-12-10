import {PackageSupervisor} from '../packages.mjs';
const supervisor=new PackageSupervisor({root:'.proton-data',timeoutMs:10000,heapMB:96});
const pkg={manifest:{id:'demo-service',name:'Demo service',version:'1.0.0',entry:'main.ptn',permissions:[]},files:{'main.ptn':`import time
var count = 0
var timer = time.every(0.2, () => print("Service heartbeat"))
time.sleep(2)
timer.cancel()
print("Service finished")`}};
supervisor.on('output',(id,text)=>console.log(`[${id}] ${text}`));
const id=supervisor.launchPackage(pkg,{timeoutMs:5000,restarts:1});
const monitor=setInterval(()=>{const a=supervisor.stats().find(p=>p.id===id);if(a?.metrics)console.log(`RSS: ${(a.metrics.rss/1048576).toFixed(1)} MiB; heap: ${(a.metrics.heapUsed/1048576).toFixed(1)} MiB; CPU time: ${(a.metrics.cpuUserUs+a.metrics.cpuSystemUs)/1000} ms`);},500);
try{const result=await supervisor.wait(id);console.log('Status:',result.status);if(!result.ok)process.exitCode=1;supervisor.reap(id);}finally{clearInterval(monitor);await supervisor.close();}
