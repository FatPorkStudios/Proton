import fs from 'node:fs/promises';
import path from 'node:path';
import {Supervisor} from './supervisor.mjs';
const [file,...flags]=process.argv.slice(2);if(!file){console.error('Usage: node systems/cli.mjs FILE [--system] [--fs] [--ipc] [--process]');process.exit(1)}
const sup=new Supervisor({root:path.resolve('.proton-data')});sup.on('output',(_,text)=>console.log(text));try{let id=sup.launch(await fs.readFile(file,'utf8'),{permissions:['system','fs','ipc','process'].filter(p=>flags.includes('--'+p))});let r=await sup.wait(id);if(!r.ok){console.error(r.error.message);process.exitCode=1}}finally{await sup.close()}
