import {Supervisor} from '../supervisor.mjs';
const supervisor=new Supervisor({root:'./.proton-data'});
supervisor.on('output',(id,text)=>console.log(`[${id}] ${text}`));
try{
 const receiver=supervisor.launch('import ipc\nvar message=ipc.receive(5000)\nprint(message["value"])',{name:'receiver',permissions:['ipc']});
 const sender=supervisor.launch(`import ipc\nipc.send(${receiver}, "Hello from another Proton process")`,{name:'sender',permissions:['ipc']});
 const results=await Promise.all([supervisor.wait(sender),supervisor.wait(receiver)]);
 if(results.some(r=>!r.ok)){console.error(results);process.exitCode=1;}
}finally{await supervisor.close()}
